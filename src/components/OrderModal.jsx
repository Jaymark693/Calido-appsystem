import React, { useState, useEffect } from "react";

const OrderModal = ({ visible, onClose, defaultType }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [carType, setCarType] = useState(defaultType || "Sedan");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (visible) {
      setSuccess(false);
      setSubmitting(false);
      setName("");
      setEmail("");
      setPhone("");
      setNotes("");
      setCarType(defaultType || "Sedan");
    }
  }, [visible, defaultType]);

  if (!visible) return null;

  const validate = () => {
    if (!name.trim()) return "Please enter your name.";
    if (!email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) return "Please enter a valid email.";
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      alert(err);
      return;
    }
    setSubmitting(true);
    // simulate network request
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      console.log("Order submitted:", { name, email, phone, carType, notes });
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 p-6">
        <button className="absolute top-3 right-3 text-gray-600" onClick={onClose} aria-label="Close">✕</button>
        {!success ? (
          <form onSubmit={handleSubmit}>
            <h3 className="text-2xl font-bold mb-4">Place an Order</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="border rounded px-3 py-2" />
              <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="border rounded px-3 py-2" />
              <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone (optional)" className="border rounded px-3 py-2" />
              <select value={carType} onChange={e=>setCarType(e.target.value)} className="border rounded px-3 py-2">
                <option>Sedan</option>
                <option>SUV</option>
                <option>Sports</option>
                <option>Electric</option>
              </select>
            </div>
            <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Additional notes" className="w-full border rounded px-3 py-2 mt-3" rows={4} />

            <div className="mt-4 flex items-center gap-3">
              <button type="submit" disabled={submitting} className="px-4 py-2 bg-indigo-600 text-white rounded">
                {submitting ? "Placing order..." : "Place Order"}
              </button>
              <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            </div>
          </form>
        ) : (
          <div className="text-center py-8">
            <h3 className="text-2xl font-bold mb-2">Thank you!</h3>
            <p className="text-gray-600 mb-4">Your order request has been received. We will contact you soon.</p>
            <div className="flex justify-center">
              <button onClick={onClose} className="px-4 py-2 bg-indigo-600 text-white rounded">Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderModal;
