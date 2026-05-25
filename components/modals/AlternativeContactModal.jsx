"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { readCookie } from "@/lib/cookies";

const STORE_URL = "https://www.onlinelegalindia.com/payment/store-alternative-number.php";
const SHOW_EVENT = "oli-show-alternative-contact";

export default function AlternativeContactModal() {
  const [open, setOpen] = useState(false);
  const [registeredMobile, setRegisteredMobile] = useState("");
  const [alternativeNumber, setAlternativeNumber] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const showModal = useCallback((mobile) => {
    setRegisteredMobile(mobile || "");
    setOpen(true);
  }, []);

  useEffect(() => {
    const handleShow = (event) => {
      showModal(event.detail?.mobile);
    };
    window.addEventListener(SHOW_EVENT, handleShow);
    return () => window.removeEventListener(SHOW_EVENT, handleShow);
  }, [showModal]);

  const validateNumber = (value) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length !== 10) {
      return "Only 10 digit phone number is valid.";
    }
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const error = validateNumber(alternativeNumber);
    if (error) {
      setFieldError(error);
      return;
    }

    const _oclid = readCookie("_oclid");
    if (!_oclid) {
      setFieldError("Session expired. Please refresh the page.");
      return;
    }

    setFieldError("");
    setSubmitting(true);

    const body = new URLSearchParams({
      alternativeContactNumber: alternativeNumber.replace(/\D/g, ""),
      action: "store-alter-number",
      _oclid,
    });

    try {
      const response = await fetch(STORE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      const data = await response.json();

      if (data.success) {
        setResponseMessage(
          `<div class="alert alert-danger" role="alert" style="color: #155724;background-color: #d4edda;border-color: #c3e6cb;">${data.msg}</div>`
        );
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else if (data.msg && typeof data.msg === "object") {
        const msg = data.msg.alternativeContactNumber;
        setFieldError(Array.isArray(msg) ? msg[0] : msg || "Please enter a valid phone number.");
      } else {
        setFieldError(data.msg || "Something went wrong. Please try again.");
      }
    } catch {
      setFieldError("Unable to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) {
    return null;
  }

  return (
    <section className="fic_common_modal_twenty_two">
      <div
        className="modal customar_login_inner fade show"
        id="alternative-phone-number-popup"
        tabIndex={-1}
        role="dialog"
        aria-labelledby="exampleModalLabel"
        aria-hidden={false}
        style={{ display: "block" }}
      >
        <div className="modal-dialog new_modal_dialog" role="document">
          <div className="modal-content custom_modal_content">
            <Image
              className="num_form_top_hover"
              src="https://www.onlinelegalindia.com/images/num_pop_pic2.webp"
              alt="Pop Pic"
              width={120}
              height={120}
              unoptimized
            />
            <Image
              className="num_form_bottom_hover"
              src="https://www.onlinelegalindia.com/images/num_pop_pic1.webp"
              alt="Num Pop Pic"
              width={120}
              height={120}
              unoptimized
            />
            <div className="modal-header modal_header_modal_body">
              <button
                type="button"
                className="close"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body custom_body_custom">
              <div className="popup_logo">
                <Image
                  src="https://www.onlinelegalindia.com/images/logos/alternative-contact-popup-logo.webp"
                  alt="logo"
                  className="img-fluid"
                  width={200}
                  height={60}
                  unoptimized
                />
              </div>
              <div
                id="response-messages"
                dangerouslySetInnerHTML={responseMessage ? { __html: responseMessage } : undefined}
              />
              <form
                id="alternative-contact-popup-form"
                className="acpf_margin"
                method="POST"
                onSubmit={handleSubmit}
              >
                <div className="form-group">
                  <label htmlFor="registeredMobileNumber" className="lable_custom">
                    Registered Number
                    <span>(We could not get connected with you)</span>
                  </label>
                  <input
                    type="text"
                    className="form-control custom_control"
                    placeholder="Registered Phone Number"
                    id="registeredMobileNumber"
                    value={registeredMobile}
                    readOnly
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="alternativeContactNumber" className="lable_custom">
                    Enter Alternative Number
                  </label>
                  <input
                    type="text"
                    className={`form-control custom_control ${fieldError ? "is-invalid" : ""}`}
                    placeholder="Enter Alternative Phone Number"
                    name="alternativeContactNumber"
                    id="alternativeContactNumber"
                    value={alternativeNumber}
                    maxLength={10}
                    onChange={(e) => {
                      setAlternativeNumber(e.target.value.replace(/\D/g, "").slice(0, 10));
                      setFieldError("");
                    }}
                  />
                  {fieldError && (
                    <label id="alternativeContactNumber-error" className="error" htmlFor="alternativeContactNumber">
                      {fieldError}
                    </label>
                  )}
                </div>
                <div className="popup_button">
                  <button
                    type="submit"
                    className="btn popup_button_holder alternative-contact-popup-submit-btn"
                    disabled={submitting}
                  >
                    {submitting ? "Please Wait.." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" onClick={() => setOpen(false)} role="presentation" />
    </section>
  );
}

export function dispatchAlternativeContactModal(mobile) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(SHOW_EVENT, { detail: { mobile } }));
  }
}
