import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  changeMyPasswordApi,
  getMyProfileApi,
  updateMyProfileApi,
} from "../services/allApi";

function Profile({ isDarkMode, onToggleTheme }) {
  const [profile, setProfile] = useState({
    username: "",
    email: "",
    phone: "",
    userType: "",
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        setProfileError("");

        const response = await getMyProfileApi();
        const user = response.data?.user;

        if (!user) {
          setProfileError("Could not load your profile.");
          return;
        }

        setProfile({
          username: user.username || "",
          email: user.email || "",
          phone: user.phone || "",
          userType: user.userType || "",
        });
      } catch (error) {
        const message = error.response?.data;

        setProfileError(
          typeof message === "string"
            ? message
            : "Could not load your profile. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, []);

  function handleProfileChange(event) {
    const { name, value } = event.target;

    setProfile((currentProfile) => ({
      ...currentProfile,
      [name]: value,
    }));

    setProfileError("");
    setProfileSuccess("");
  }

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setProfileError("");
    setProfileSuccess("");
    setIsSavingProfile(true);

    try {
      const response = await updateMyProfileApi({
        username: profile.username,
        phone: profile.phone,
      });

      const updatedUser = response.data?.user;

      if (updatedUser) {
        setProfile((currentProfile) => ({
          ...currentProfile,
          username: updatedUser.username || currentProfile.username,
          email: updatedUser.email || currentProfile.email,
          phone: updatedUser.phone || currentProfile.phone,
          userType: updatedUser.userType || currentProfile.userType,
        }));
      }

      setProfileSuccess(
        response.data?.message || "Profile updated successfully."
      );
    } catch (error) {
      const message = error.response?.data;

      setProfileError(
        typeof message === "string"
          ? message
          : "Could not update your profile. Please try again."
      );
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (newPassword !== confirmNewPassword) {
      setPasswordError("The new passwords do not match.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }

    setIsChangingPassword(true);

    try {
      const response = await changeMyPasswordApi({
        currentPassword,
        newPassword,
      });

      setPasswordSuccess(
        response.data?.message || "Password changed successfully."
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (error) {
      const message = error.response?.data;

      setPasswordError(
        typeof message === "string"
          ? message
          : "Could not change your password. Please try again."
      );
    } finally {
      setIsChangingPassword(false);
    }
  }

  return (
    <>
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={onToggleTheme}
      />

      <main className="min-h-[70vh] px-5 py-12">
        <div className="mx-auto max-w-3xl">
          <p
            className="text-sm font-bold tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            ACCOUNT SETTINGS
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            My profile
          </h1>

          <p className="mt-3 leading-7 theme-muted">
            View your account details and manage your password.
          </p>

          {isLoading ? (
            <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface">
              <p className="theme-muted">Loading your profile...</p>
            </section>
          ) : (
            <>
              <section className="mt-8 rounded-2xl border p-6 theme-border theme-surface md:p-8">
                <h2 className="text-2xl font-bold">Profile details</h2>

                <form className="mt-6" onSubmit={handleProfileSubmit}>
                  <label
                    className="mb-2 block text-sm font-semibold"
                    htmlFor="username"
                  >
                    Name
                  </label>

                  <input
                    className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                    id="username"
                    name="username"
                    type="text"
                    value={profile.username}
                    onChange={handleProfileChange}
                    autoComplete="name"
                    required
                  />

                  <label
                    className="mb-2 block text-sm font-semibold"
                    htmlFor="email"
                  >
                    Email address
                  </label>

                  <input
                    className="mb-5 w-full rounded-lg border px-4 py-3 opacity-70 theme-border theme-surface theme-text"
                    id="email"
                    name="email"
                    type="email"
                    value={profile.email}
                    readOnly
                  />

                  <p className="-mt-3 mb-5 text-xs theme-muted">
                    Your email address is used to sign in and can’t be changed here.
                  </p>

                  <label
                    className="mb-2 block text-sm font-semibold"
                    htmlFor="phone"
                  >
                    Phone number
                  </label>

                  <input
                    className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                    id="phone"
                    name="phone"
                    type="tel"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    autoComplete="tel"
                    required
                  />

                  <div className="mb-6">
                    <p className="text-sm font-semibold">Account role</p>
                    <p className="mt-1 capitalize theme-muted">
                      {profile.userType || "—"}
                    </p>
                  </div>

                  {profileError && (
                    <p className="mb-4 text-sm text-red-600" role="alert">
                      {profileError}
                    </p>
                  )}

                  {profileSuccess && (
                    <p className="mb-4 text-sm text-green-700" role="status">
                      {profileSuccess}
                    </p>
                  )}

                  <button
                    className="rounded-lg px-5 py-3 font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60"
                    type="submit"
                    disabled={isSavingProfile}
                  >
                    {isSavingProfile ? "Saving..." : "Save profile"}
                  </button>
                </form>
              </section>

              <section className="mt-6 rounded-2xl border p-6 theme-border theme-surface md:p-8">
                <h2 className="text-2xl font-bold">Change password</h2>

                <p className="mt-2 leading-7 theme-muted">
                  Enter your current password, then choose a new one with at
                  least 8 characters.
                </p>

                <form className="mt-6" onSubmit={handlePasswordSubmit}>
                  <label
                    className="mb-2 block text-sm font-semibold"
                    htmlFor="currentPassword"
                  >
                    Current password
                  </label>

                  <input
                    className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                    id="currentPassword"
                    name="currentPassword"
                    type="password"
                    value={currentPassword}
                    onChange={(event) => {
                      setCurrentPassword(event.target.value);
                      setPasswordError("");
                      setPasswordSuccess("");
                    }}
                    autoComplete="current-password"
                    required
                  />

                  <label
                    className="mb-2 block text-sm font-semibold"
                    htmlFor="newPassword"
                  >
                    New password
                  </label>

                  <input
                    className="mb-5 w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(event) => {
                      setNewPassword(event.target.value);
                      setPasswordError("");
                      setPasswordSuccess("");
                    }}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  <label
                    className="mb-2 block text-sm font-semibold"
                    htmlFor="confirmNewPassword"
                  >
                    Confirm new password
                  </label>

                  <input
                    className="w-full rounded-lg border px-4 py-3 theme-border theme-surface theme-text"
                    id="confirmNewPassword"
                    name="confirmNewPassword"
                    type="password"
                    value={confirmNewPassword}
                    onChange={(event) => {
                      setConfirmNewPassword(event.target.value);
                      setPasswordError("");
                      setPasswordSuccess("");
                    }}
                    autoComplete="new-password"
                    minLength={8}
                    required
                  />

                  {passwordError && (
                    <p className="mt-4 text-sm text-red-600" role="alert">
                      {passwordError}
                    </p>
                  )}

                  {passwordSuccess && (
                    <p className="mt-4 text-sm text-green-700" role="status">
                      {passwordSuccess}
                    </p>
                  )}

                  <button
                    className="mt-6 rounded-lg px-5 py-3 font-semibold theme-primary disabled:cursor-not-allowed disabled:opacity-60"
                    type="submit"
                    disabled={isChangingPassword}
                  >
                    {isChangingPassword
                      ? "Changing password..."
                      : "Change password"}
                  </button>
                </form>
              </section>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Profile;