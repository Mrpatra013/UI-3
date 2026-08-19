import { useEffect, useRef, useState } from "react";
import IconButton from "../common/IconButton.jsx";
import Pill from "../common/Pill.jsx";
import Eyebrow from "../common/Eyebrow.jsx";
import SplitText from "../common/SplitText.jsx";
import { CheckIcon, CloseIcon } from "../common/icons.jsx";
import { useSpringValue } from "../../hooks/useSpringValue.js";
import { useUI, useScrollLock } from "../../context/UIContext.jsx";
import { applyOpacityToRef, applyToRef } from "../../lib/transform.js";
import { getRevealNodes, playReveal } from "../../lib/reveal.js";
import { EASE } from "../../lib/easing.js";
import { validateBooking } from "../../lib/validateBooking.js";
import "./BookingModal.css";

const EMPTY_FORM = { name: "", email: "", message: "" };
const PANEL_HIDDEN = { opacity: 0, y: 28, scale: 0.96 };
const PANEL_SHOWN = { opacity: 1, y: 0, scale: 1 };
const RESET_DELAY_MS = 350;
const SEND_MS = 700;

/**
 * "Book a Visit" dialog. Validates inline, then simulates the send — there is
 * no backend, so point `onSubmit` at your form service to make it real.
 */
export default function BookingModal({ modal }) {
  const { modalOpen, closeModal } = useUI();
  useScrollLock(modalOpen);

  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const titleRef = useRef(null);
  const nameRef = useRef(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");
  const [fieldErrors, setFieldErrors] = useState({});
  const [greeting, setGreeting] = useState("there");
  const sendTimer = useRef(null);

  const backdrop = useSpringValue({ opacity: 0 }, { tension: 240, friction: 30 }, applyOpacityToRef(backdropRef));
  const panel = useSpringValue(PANEL_HIDDEN, { tension: 240, friction: 26 }, applyToRef(panelRef));

  useEffect(() => {
    backdrop.set({ opacity: modalOpen ? 1 : 0 });
    panel.set(modalOpen ? PANEL_SHOWN : PANEL_HIDDEN);

    if (modalOpen) {
      playReveal(getRevealNodes(titleRef.current), { stagger: 90, duration: 800, easing: EASE.easeOutExpo });
      const focusTimer = setTimeout(() => nameRef.current?.focus(), 120);
      return () => clearTimeout(focusTimer);
    }

    // Clear the form only once the panel has animated away.
    const resetTimer = setTimeout(() => {
      setForm(EMPTY_FORM);
      setStatus("idle");
      setFieldErrors({});
    }, RESET_DELAY_MS);
    return () => clearTimeout(resetTimer);
  }, [modalOpen, backdrop, panel]);

  useEffect(() => () => clearTimeout(sendTimer.current), []);

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const { values, errors } = validateBooking(form);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setStatus("sending");
    setGreeting(values.name.split(/\s+/)[0] || "there");

    sendTimer.current = setTimeout(() => setStatus("success"), SEND_MS);
  };

  const sending = status === "sending";
  const succeeded = status === "success";

  return (
    <div className={`modal${modalOpen ? " open" : ""}`} aria-hidden={!modalOpen}>
      <div className="modal-backdrop" ref={backdropRef} onClick={closeModal} />
      <div className="modal-panel" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head">
          <div>
            <Eyebrow tone="dark">{modal.eyebrow}</Eyebrow>
            <SplitText
              as="h2"
              id="modal-title"
              className="modal-title"
              mode="lines"
              lines={modal.title}
              ref={titleRef}
            />
          </div>
          <IconButton icon={CloseIcon} tone="on-light" aria-label="Close dialog" onClick={closeModal} />
        </div>

        <form className="modal-form" onSubmit={onSubmit} noValidate hidden={succeeded}>
          <label className="field">
            <span>{modal.fields.name.label}</span>
            <input
              ref={nameRef}
              type="text"
              name="name"
              value={form.name}
              onChange={updateField("name")}
              placeholder={modal.fields.name.placeholder}
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.name)}
            />
            {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
          </label>

          <label className="field">
            <span>{modal.fields.email.label}</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={updateField("email")}
              placeholder={modal.fields.email.placeholder}
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
            />
            {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
          </label>

          <label className="field">
            <span>{modal.fields.message.label}</span>
            <textarea
              name="message"
              rows="3"
              value={form.message}
              onChange={updateField("message")}
              placeholder={modal.fields.message.placeholder}
              aria-invalid={Boolean(fieldErrors.message)}
            />
            {fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}
          </label>

          <button type="submit" className="submit-btn" disabled={sending}>
            {sending ? modal.sendingLabel : modal.submitLabel}
          </button>
        </form>

        <div className="success" hidden={!succeeded}>
          <div className="check">
            <CheckIcon />
          </div>
          <h3>{modal.success.title}</h3>
          <p>{modal.success.body.replace("{name}", greeting)}</p>
          <Pill variant="solid" onClick={closeModal}>
            {modal.success.cta}
          </Pill>
        </div>
      </div>
    </div>
  );
}
