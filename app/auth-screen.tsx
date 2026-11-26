
"use client";

import { useState, useRef } from "react";
import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
  type User
} from "firebase/auth";
import { auth } from "@/lib/firebase";

type Props = {
  onGuest: () => void;
  onAuthenticated: (user: User) => void;
};

export default function AuthScreen({ onGuest, onAuthenticated }: Props) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("+880");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] =
    useState<ConfirmationResult | null>(null);
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const recaptcha = useRef<RecaptchaVerifier | null>(null);

  async function handleGoogle() {
    setLoading(true);
    setMessage("");
    try {
      const result = await signInWithPopup(
        auth,
        new GoogleAuthProvider()
      );
      onAuthenticated(result.user);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Google login failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const result = mode === "register"
        ? await createUserWithEmailAndPassword(auth, email, password)
        : await signInWithEmailAndPassword(auth, email, password);

      onAuthenticated(result.user);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleReset() {
    if (!email.trim()) {
      setMessage("আগে তোমার Email লিখো।");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email পাঠানো হয়েছে।");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Reset failed");
    }
  }

  async function sendOTP() {
    setLoading(true);
    setMessage("");

    try {
      if (!recaptcha.current) {
        recaptcha.current = new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          { size: "normal" }
        );
      }

      const result = await signInWithPhoneNumber(
        auth,
        phone,
        recaptcha.current
      );

      setConfirmation(result);
      setMessage("OTP পাঠানো হয়েছে।");
    } catch (error) {
      recaptcha.current?.clear();
      recaptcha.current = null;
      setMessage(error instanceof Error ? error.message : "OTP পাঠানো যায়নি");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOTP() {
    if (!confirmation) return;

    setLoading(true);
    try {
      const result = await confirmation.confirm(otp);
      onAuthenticated(result.user);
    } catch {
      setMessage("OTP সঠিক নয়। আবার চেষ্টা করো।");
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: "100%",
    padding: "13px",
    border: "1px solid #dce5df",
    borderRadius: "10px",
    marginTop: "7px",
    boxSizing: "border-box" as const,
    fontSize: "15px"
  };

  const buttonStyle = {
    width: "100%",
    padding: "13px",
    borderRadius: "10px",
    border: "none",
    background: "#087b55",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "12px",
    fontSize: "15px"
  };

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      background: "#f2f7f3",
      fontFamily: "Arial, sans-serif"
    }}>
      <section style={{
        width: "100%",
        maxWidth: "410px",
        background: "white",
        padding: "28px",
        borderRadius: "20px",
        boxShadow: "0 10px 40px #173c2415",
        boxSizing: "border-box"
      }}>
        <div style={{ textAlign: "center", marginBottom: "25px" }}>
          <div style={{
            width: "55px",
            height: "55px",
            borderRadius: "16px",
            background: "#087b55",
            color: "white",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 12px",
            fontSize: "27px"
          }}>৳</div>

          <h1 style={{ margin: "0", color: "#174c37" }}>
            Daily Student Hisab
          </h1>
          <p style={{ color: "#718078", fontSize: "14px" }}>
            Manage your money, your way.
          </p>
        </div>

        <button
          onClick={handleGoogle}
          disabled={loading}
          style={{
            ...inputStyle,
            background: "white",
            cursor: "pointer",
            fontWeight: 600
          }}
        >
          Continue with Google
        </button>

        <div style={{
          display: "flex",
          gap: "8px",
          margin: "20px 0"
        }}>
          <button
            onClick={() => { setMethod("email"); setMessage(""); }}
            style={{
              ...inputStyle,
              margin: 0,
              background: method === "email" ? "#e5f3eb" : "white",
              borderColor: method === "email" ? "#087b55" : "#dce5df"
            }}
          >Email</button>

          <button
            onClick={() => { setMethod("phone"); setMessage(""); }}
            style={{
              ...inputStyle,
              margin: 0,
              background: method === "phone" ? "#e5f3eb" : "white",
              borderColor: method === "phone" ? "#087b55" : "#dce5df"
            }}
          >Mobile OTP</button>
        </div>

        {method === "email" ? (
          <form onSubmit={handleEmail}>
            <label>Email address</label>
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={inputStyle}
            />

            <label style={{ display: "block", marginTop: "15px" }}>
              Password
            </label>
            <input
              required
              minLength={6}
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              style={inputStyle}
            />

            <button type="submit" disabled={loading} style={buttonStyle}>
              {loading ? "Please wait..." :
                mode === "login" ? "Login" : "Create Account"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              style={{
                ...buttonStyle,
                background: "transparent",
                color: "#087b55"
              }}
            >
              Forgot Password?
            </button>

            <p style={{ textAlign: "center", fontSize: "14px" }}>
              {mode === "login" ? "New here?" : "Already have an account?"}
              {" "}
              <button
                type="button"
                onClick={() => setMode(mode === "login" ? "register" : "login")}
                style={{
                  border: "none",
                  background: "none",
                  color: "#087b55",
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                {mode === "login" ? "Sign Up" : "Login"}
              </button>
            </p>
          </form>
        ) : (
          <div>
            <label>Mobile number</label>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="+8801XXXXXXXXX"
              style={inputStyle}
              disabled={!!confirmation}
            />

            {!confirmation ? (
              <button
                onClick={sendOTP}
                disabled={loading}
                style={buttonStyle}
              >
                Send OTP
              </button>
            ) : (
              <>
                <label style={{ display: "block", marginTop: "15px" }}>
                  Verification code
                </label>
                <input
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  style={inputStyle}
                />
                <button
                  onClick={verifyOTP}
                  disabled={loading}
                  style={buttonStyle}
                >
                  Verify OTP
                </button>
              </>
            )}

            <div id="recaptcha-container" style={{ marginTop: "12px" }} />
          </div>
        )}

        {message && (
          <p style={{
            background: "#fff5e8",
            padding: "10px",
            borderRadius: "8px",
            fontSize: "13px",
            overflowWrap: "anywhere"
          }}>{message}</p>
        )}

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          margin: "22px 0",
          color: "#9aa49e"
        }}>
          <hr style={{ flex: 1, border: 0, borderTop: "1px solid #e5ebe6" }}/>
          OR
          <hr style={{ flex: 1, border: 0, borderTop: "1px solid #e5ebe6" }}/>
        </div>

        <button
          onClick={onGuest}
          style={{
            ...buttonStyle,
            background: "#edf5ef",
            color: "#176344"
          }}
        >
          Continue as Guest
        </button>

        <p style={{
          textAlign: "center",
          fontSize: "11px",
          color: "#87938b",
          marginTop: "18px"
        }}>
          Guest mode · No account required
        </p>
      </section>
    </main>
  );
}
