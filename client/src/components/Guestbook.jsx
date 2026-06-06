import React, { useState, useEffect } from "react";
import { MessageSquare, Calendar, Trash2, Send, Clock, User, Mail, Building, Inbox, Lock } from "lucide-react";
import API from "../config";

export default function Guestbook() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    password: ""
  });
  const [formStatus, setFormStatus] = useState(null);

  // Load messages from MongoDB
  const loadMessages = async () => {
    try {
      const res = await fetch(`${API}/api/messages`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (e) {
      console.error("Failed to load messages:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  // Format date helper
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus(null);
    setSubmitting(true);
    
    try {
      const res = await fetch(`${API}/api/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (!res.ok) throw new Error("Failed to post message");
      
      const newMsg = await res.json();
      setMessages([newMsg, ...messages]);
      // Save the delete password locally so the poster can later delete their message
      try {
        if (formData.password && formData.password.length > 0) {
          const mapRaw = localStorage.getItem("guestbookDeletePasswords");
          const map = mapRaw ? JSON.parse(mapRaw) : {};
          map[newMsg._id] = formData.password;
          localStorage.setItem("guestbookDeletePasswords", JSON.stringify(map));
        }
      } catch (e) {
        console.warn("Could not save delete password locally", e);
      }

      setFormData({ name: "", email: "", company: "", message: "", password: "" });
      setFormStatus({ type: "success", text: "Message posted successfully! 🚀" });
      
      // Clear success message after 4s
      setTimeout(() => setFormStatus(null), 4000);
      
    } catch (e) {
      setFormStatus({ type: "error", text: "Error posting message. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    try {
      const typed = window.prompt("Enter delete password for this message:");
      if (typed === null) return; // user cancelled

      // Compare with locally stored password (the one used when posting)
      const mapRaw = localStorage.getItem("guestbookDeletePasswords");
      const map = mapRaw ? JSON.parse(mapRaw) : {};
      const original = map[id];

      if (!original) {
        alert("No local password found for this message. If you set a password when posting, try the exact password, otherwise deletion is not allowed from this browser.");
        return;
      }

      if (typed !== original) {
        alert("Password does not match the one used when posting. Deletion cancelled.");
        return;
      }

      const res = await fetch(`${API}/api/messages/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: typed })
      });

      if (res.ok) {
        // remove from local store
        delete map[id];
        localStorage.setItem("guestbookDeletePasswords", JSON.stringify(map));
        setMessages(messages.filter((m) => m._id !== id));
      } else {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "Failed to delete message (wrong password or protected).");
      }
    } catch (e) {
      console.error("Failed to delete message", e);
    }
  };

  return (
    <div className="guestbook" id="guestbook-container">
      {/* Header */}
      <div className="guestbook__header">
        <h2 className="guestbook__title">
          <MessageSquare style={{ width: '2rem', height: '2rem', color: 'var(--blue-500)' }} />
          <span>Visitor Guestbook</span>
        </h2>
        <p className="guestbook__subtitle">
          Leave a mark. These messages are persisted to a live MongoDB Cluster Atlas deployment directly via Express.
        </p>
      </div>

      <div className="guestbook__grid">
        {/* Left Column: Input Form */}
        <div className="guest-form" id="guestbook-form-card">
          <div>
            <h3 className="guest-form__title">Drop a Message</h3>
            <p className="guest-form__subtitle">Share feedback or opportunities</p>
          </div>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                <User style={{ width: '0.875rem', height: '0.875rem' }} /> Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="e.g. Navin Recruiters"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <Mail style={{ width: '0.875rem', height: '0.875rem' }} /> Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Optional"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="company" className="form-label">
                  <Building style={{ width: '0.875rem', height: '0.875rem' }} /> Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Optional"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="message" className="form-label">
                <MessageSquare style={{ width: '0.875rem', height: '0.875rem' }} /> Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Your thoughts on the portfolio..."
                value={formData.message}
                onChange={handleInputChange}
                className="form-input"
                rows="4"
              />
            </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  <Lock style={{ width: '0.875rem', height: '0.875rem' }} /> Delete Password (optional)
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Set a password to allow deleting this message"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            
            {formStatus && (
              <div className={formStatus.type === "error" ? "form-error" : "form-success"}>
                {formStatus.text}
              </div>
            )}
            
            <button
              type="submit"
              disabled={submitting}
              className="form-submit"
            >
              {submitting ? "Posting to MongoDB..." : "Sign Guestbook"}
            </button>
          </form>
        </div>

        {/* Right Column: Message Feed Timeline */}
        <div className="messages-timeline" id="guestbook-timeline-feed">
          <div className="messages-timeline__header">
            <span className="messages-timeline__title">Public Ledger</span>
            <span className="messages-timeline__count">{messages.length} Entries</span>
          </div>
          
          <div className="messages-list">
            {loading ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--slate-400)' }}>
                <Clock className="animate-spin" style={{ width: '1.5rem', height: '1.5rem', margin: '0 auto' }} />
                <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', fontFamily: 'var(--font-mono)' }}>Loading records from Express API...</p>
              </div>
            ) : messages.length === 0 ? (
              <div className="empty-state">
                <Inbox style={{ width: '2.5rem', height: '2.5rem', margin: '0 auto', opacity: '0.5' }} />
                <p style={{ marginTop: '0.75rem' }}>No messages yet. Be the first to drop a comment in the schema!</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg._id} className="guest-msg group">
                  <div className="guest-msg__top">
                    <div className="guest-msg__author">
                      <div className="guest-msg__avatar">
                        {msg.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <h4 className="guest-msg__name">{msg.name}</h4>
                          {msg.company && (
                            <span className="guest-msg__company">{msg.company}</span>
                          )}
                        </div>
                        {msg.email && <div className="guest-msg__email">{msg.email}</div>}
                      </div>
                    </div>
                    
                    <div className="guest-msg__meta">
                      <div className="guest-msg__date">
                        <Calendar style={{ width: '0.75rem', height: '0.75rem' }} />
                        <span>{formatDate(msg.timestamp)}</span>
                      </div>
                      <button
                        onClick={() => handleDelete(msg._id)}
                        className="guest-msg__delete"
                        title="Delete record"
                      >
                        <Trash2 style={{ width: '1rem', height: '1rem' }} />
                      </button>
                    </div>
                  </div>
                  
                  <p className="guest-msg__text">{msg.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
