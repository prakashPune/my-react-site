
import React, { useEffect, useState } from "react";
import "./portfolio2.css";
import { db, authReady } from "./firebase";
import {
  collection,
  doc,
  onSnapshot,
  runTransaction,
} from "firebase/firestore";

const friends = [
  { name: "Anuj", initials: "AN", color: "yellow" },
  { name: "Rigal", initials: "RI", color: "green" },
  { name: "Kuldip", initials: "KU", color: "blue" },
  { name: "Bhavin", initials: "BH", color: "pink" },
  { name: "Pintu", initials: "PI", color: "purple" },
];

const initialCounts = Object.fromEntries(
  friends.map((friend) => [friend.name, 0])
);

export default function App2() {
  const [counts, setCounts] = useState(initialCounts);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let unsubscribe = null;
    let active = true;

    authReady
      .then(() => {
        if (!active) return;

        unsubscribe = onSnapshot(
          collection(db, "friendCounts"),
          (snapshot) => {
            const updatedCounts = { ...initialCounts };

            snapshot.forEach((document) => {
              if (
                Object.prototype.hasOwnProperty.call(
                  initialCounts,
                  document.id
                )
              ) {
                updatedCounts[document.id] =
                  document.data().count ?? 0;
              }
            });

            setCounts(updatedCounts);
            setLoading(false);
            setError("");
          },
          (err) => {
            console.error("Firestore read error:", err);
            setError("Unable to load counts. Check Firebase settings.");
            setLoading(false);
          }
        );
      })
      .catch((err) => {
        console.error("Anonymous sign-in error:", err);
        if (active) {
          setError("Unable to connect. Check Firebase Authentication.");
          setLoading(false);
        }
      });

    return () => {
      active = false;
      if (unsubscribe) unsubscribe();
    };
  }, []);

  async function countFriend(name) {
    setSelectedFriend(name);
    setError("");

    try {
      await authReady;

      const friendRef = doc(db, "friendCounts", name);

      await runTransaction(db, async (transaction) => {
        const friendDoc = await transaction.get(friendRef);

        if (!friendDoc.exists()) {
          throw new Error(
            `Missing Firestore document: ${name}`
          );
        }

        const currentCount = friendDoc.data().count;

        if (
          !Number.isInteger(currentCount) ||
          currentCount < 0
        ) {
          throw new Error(`Invalid count for ${name}`);
        }

        transaction.update(friendRef, {
          count: currentCount + 1,
        });
      });
    } catch (err) {
      console.error("Count update error:", err);
      setError(
        err.message?.startsWith("Missing Firestore document:")
          ? `${name}'s count document is missing in Firestore.`
          : "Count could not be saved. Check your connection and Firebase rules."
      );
    }
  }

  const totalClicks = Object.values(counts).reduce(
    (total, count) => total + count,
    0
  );

  const maxCount = Math.max(...Object.values(counts));

  const winners =
    maxCount === 0
      ? []
      : friends.filter(
          (friend) => counts[friend.name] === maxCount
        );

  return (
    <main className="friends-page">
      <div className="friend-glow glow-one" />
      <div className="friend-glow glow-two" />

      <nav className="friends-nav">
        <a href="#friends" className="friends-logo">
          <span>✳</span> KAAY VISHAY !!
        </a>
        <span className="online-label">
          <i /> YOUR PEOPLE, YOUR WORLD
        </span>
      </nav>

      <section className="friends-content" id="friends">
        <div className="friends-layout">
          <div className="friends-left">
            <p className="friends-eyebrow">✦ BETTER TOGETHER</p>

            <h1>
              Life is better
              <br />
              with <span>your circle.</span>
            </h1>

            <p className="friends-description">
              Click your friends and count every moment.
              Every click adds one to their personal score.
            </p>

            <div className="friends-orbit">
              <div className="orbit-ring ring-one" />
              <div className="orbit-ring ring-two" />

              <div className="circle-center">
                <span>✳</span>
                <strong>FRIENDS</strong>
                <small>{totalClicks} TOTAL CLICKS</small>
              </div>

              {friends.map((friend, index) => (
                <button
                  type="button"
                  className={`friend-avatar avatar-${index + 1} ${
                    selectedFriend === friend.name
                      ? "avatar-selected"
                      : ""
                  }`}
                  key={friend.name}
                  onClick={() => countFriend(friend.name)}
                  aria-label={`Add one count to ${friend.name}. Current count: ${counts[friend.name]}`}
                  title={`Click to count ${friend.name}`}
                >
                  <span className={`avatar-face ${friend.color}`}>
                    {friend.initials}
                  </span>
                  <span className="avatar-name">
                    {friend.name}
                  </span>
                </button>
              ))}
            </div>

            <div className="friends-footer">
              <span>∞</span>
              <p>Small circle. Big memories.</p>
            </div>
          </div>

          <aside className="count-card">
            <div className="count-card-header">
              <div>
                <p className="count-kicker">YOUR CREW</p>
                <h2>Friend Counts</h2>
              </div>
              <span className="count-icon">✳</span>
            </div>

            <div className="winner-box">
              <p className="count-kicker">🏆 WINNER IS</p>
              <h3>
                {winners.length === 0
                  ? "Waiting for a winner..."
                  : winners
                      .map((friend) => friend.name)
                      .join(" & ")}
              </h3>
              {winners.length > 0 && (
                <p>
                  {maxCount} {maxCount === 1 ? "click" : "clicks"}
                </p>
              )}
            </div>

            <div className="total-count-box">
              <span>Total clicks</span>
              <strong key={totalClicks}>{totalClicks}</strong>
              <small>Across all friends</small>
            </div>

            <div className="count-list">
              {friends.map((friend) => (
                <div
                  className={`count-row ${
                    selectedFriend === friend.name
                      ? "count-row-active"
                      : ""
                  }`}
                  key={friend.name}
                >
                  <span className={`mini-avatar ${friend.color}`}>
                    {friend.initials}
                  </span>

                  <span className="count-friend-name">
                    {friend.name}
                  </span>

                  <span className="count-number">
                    {counts[friend.name]}
                  </span>
                </div>
              ))}
            </div>

            <p className="count-hint">
              <span>↗</span> Click any friend to increase their count.
            </p>

            {loading && <p>Loading shared counts...</p>}

            {error && (
              <p role="alert" style={{ color: "red" }}>
                {error}
              </p>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
