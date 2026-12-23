import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MapPin, Plus, Pencil, Trash2 } from "lucide-react";
import { addAddress, deleteAddress, updateAddress } from "../features/addresses/addressesSlice";

const emptyForm = { name: "", address: "", country: "", phone: "" };

export default function AddressesPage() {
  const dispatch = useDispatch();
  const addresses = useSelector((state) => state.addresses.items);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 3) next.name = "Enter a name with at least 3 characters.";
    if (!form.address.trim()) next.address = "Address is required.";
    if (!form.country.trim()) next.country = "Country is required.";
    if (!/^\d{10}$/.test(form.phone)) next.phone = "Enter exactly 10 digits.";
    setErrors(next);
    if (Object.keys(next).length) return;
    if (editingId) dispatch(updateAddress({ ...form, id: editingId }));
    else dispatch(addAddress({ ...form, id: crypto.randomUUID() }));
    setForm(emptyForm);
    setEditingId(null);
  };

  const edit = (item) => {
    setEditingId(item.id);
    setForm({ name: item.name, address: item.address, country: item.country, phone: item.phone || "" });
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="container page-shell">
      <span className="eyebrow">DELIVERY PREFERENCES</span>
      <div className="section-heading"><h1 className="section-title">Saved addresses</h1><span className="muted-text">{addresses.length} saved</span></div>
      <div className="address-layout">
        <section className="address-form-card">
          <div className="d-flex align-items-center gap-2 mb-3"><span className="small-icon"><MapPin size={18} /></span><h2>{editingId ? "Edit address" : "Add a new address"}</h2></div>
          <form onSubmit={submit} noValidate>
            {[
              ["name", "Full name", "text"],
              ["address", "Street address", "text"],
              ["country", "Country", "text"],
              ["phone", "Phone number", "tel"]
            ].map(([name, label, type]) => (
              <div className="mb-3" key={name}>
                <label className="form-label">{label}</label>
                <input type={type} maxLength={name === "phone" ? 10 : undefined} inputMode={name === "phone" ? "numeric" : undefined} className={`form-control ${errors[name] ? "is-invalid" : ""}`} value={form[name]} onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))} />
                {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
              </div>
            ))}
            <div className="d-flex gap-2"><button className="btn btn-dark flex-fill" type="submit">{editingId ? "Update address" : "Save address"}</button>{editingId && <button className="btn btn-outline-secondary" type="button" onClick={() => { setEditingId(null); setForm(emptyForm); setErrors({}); }}>Cancel</button>}</div>
          </form>
        </section>
        <section className="saved-addresses">
          {addresses.length === 0 ? <div className="empty-state compact"><div className="empty-icon"><MapPin size={26} /></div><h3>No saved addresses</h3><p>Add an address to reuse it during checkout.</p></div> : addresses.map((item) => (
            <article className="address-card" key={item.id}>
              <div className="address-card-icon"><MapPin size={18} /></div>
              <div className="address-card-content"><h3>{item.name}</h3><p>{item.address}</p><span>{item.country}{item.phone ? ` · ${item.phone}` : ""}</span></div>
              <div className="address-actions"><button aria-label="Edit address" onClick={() => edit(item)}><Pencil size={16} /></button><button aria-label="Delete address" onClick={() => { dispatch(deleteAddress(item.id)); if (editingId === item.id) { setEditingId(null); setForm(emptyForm); } }}><Trash2 size={16} /></button></div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
