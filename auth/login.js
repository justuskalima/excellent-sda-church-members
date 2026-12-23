
/* =====================================
   EXCELLENT SDA CHURCH SYSTEM
   LOGIN MODULE
   ===================================== */

import { supabaseClient } from "../config/supabase.js";

// LOGIN
export async function loginUser(email, password) {
  if (!email || !password) {
    throw new Error("Tafadhali jaza email na password.");
  }

  const { data, error } =
    await supabaseClient.auth.signInWithPassword({
      email: email.trim(),
      password: password
    });

  if (error) {
    throw error;
  }

  return data;
}

// PASSWORD RESET
export async function resetUserPassword(email) {
  if (!email) {
    throw new Error("Tafadhali weka email yako.");
  }

  const { data, error } =
    await supabaseClient.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: window.location.origin +
          window.location.pathname
      }
    );

  if (error) {
    throw error;
  }

  return data;
}

// LOGOUT
export async function logoutUser() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    throw error;
  }
}
