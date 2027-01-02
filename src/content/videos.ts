import { newsroomEntryPath, publishedEntries } from "./newsroom";
import type { VideoRecord } from "./types";

// Published recordings, held once.
//
// Before this file existed, a video was whatever the promotion staging it said
// it was: the title, the runtime, the poster, and the embed id all lived inside
// a `PromotionRecord`, which was fine while a video appeared in exactly one
// place. Sagitta Radar Overview appears in three — the Radar system page, the
// media library, and the homepage Watch stage — and three copies of the same
// metadata is three chances for a runtime to say 1:55 on one surface and
// something else on another.
//
// Only the provider's video id is stored, never an embed URL. The frame that
// plays it builds the privacy-enhanced URL from the id (see VideoFrame), which
// is the same rule `PromotionEmbed` follows and for the same reason: one place
// constructs the third-party URL, so the no-cookie host cannot be bypassed by a
// hand-written URL on one surface.
//
// So the video is the record and the placements resolve it. A promotion at
// `video-feature` carries `videoId` and supplies only its own editorial framing
// (the stage headline, the eyebrow, the action); everything about the video
// itself is read from here. The rule is enforced in scripts/check-content.mjs.
//
// Two things are stated rather than assumed:
//
//   listing   Whether the provider lists the video publicly. Sagitta Radar
//             Overview is unlisted — it plays for anyone with the link and
//             appears in no channel listing, feed, or search result — so
//             nothing on the site may present it as browsable on a channel.
//   channel   The account it is actually published on. The two earlier videos
//             are on Sagitta Labs; this one is on Sagitta Systems. They are not
//             the same account and are not merged into one claim.

export const videos: VideoRecord[] = [
  {
    id: "banking-001",
    title: "Stablecoins Don't Replace Your Core Banking System",
    standfirst: "Sagitta Banking 001",
    description:
      "Many people now save in digital dollars. How can your bank offer that and keep its core system? This episode follows one deposit out on a stablecoin rail and back, and shows what to add in between.",
    systemSlug: "sagitta-banking",
    classification: "Report",
    provider: "youtube",
    providerVideoId: "WadUIQs8-Ag",
    sourceUrl: "https://www.youtube.com/watch?v=WadUIQs8-Ag",
    shortUrl: "https://www.youtube.com/shorts/nAqKQnsLwWI",
    channelName: "Sagitta Systems",
    listing: "public",
    duration: "1:57",
    publishedAt: "2027-01-02",
    poster: {
      src: "/watch/banking-001.jpg",
      alt: "Thumbnail of Sagitta Banking 001, Stablecoins for Banks: a large golden ledger standing beside a curved rail lit in blue, with the words Keep your ledger.",
    },
    verification: {
      status: "verified",
      source: "https://www.youtube.com/watch?v=WadUIQs8-Ag (address supplied by the owner, 2027-01-01)",
      lastVerifiedAt: "2027-01-02",
      note:
        "Not yet public on YouTube when this record was added on 2027-01-02; the owner scheduled it for 10:00 that morning. Title, runtime and poster are from the uploaded files.",
    },
    publicationState: "published",
    visibility: "public",
  },
  {
    id: "defense-review-001",
    title: "What Happens When a Protocol Can't Pause a Vulnerable Contract?",
    standfirst: "Defense Review 001",
    description:
      "Evernode is shutting down its network after an attacker drained its registry contract for almost four hours. The contract had no pause, and changing it takes a vote of more than five days. What happened, and three things to check in your own protocol.",
    systemSlug: "sagitta-defense",
    classification: "Report",
    provider: "youtube",
    providerVideoId: "d_xI3ILRisY",
    sourceUrl: "https://www.youtube.com/watch?v=d_xI3ILRisY",
    shortUrl: "https://www.youtube.com/shorts/fWlYSIHjess",
    channelName: "Sagitta Systems",
    listing: "public",
    duration: "1:30",
    publishedAt: "2027-01-01",
    poster: {
      src: "/watch/defense-review-001.jpg",
      alt: "Thumbnail of Defense Review 001, Evernode Exploit: a cracked golden switch plate with its switch broken off, with the words No off switch.",
    },
    verification: {
      status: "verified",
      source: "https://www.youtube.com/watch?v=d_xI3ILRisY (address supplied by the owner, 2027-01-01)",
      lastVerifiedAt: "2027-01-01",
      note:
        "Not yet public on YouTube when this record was added on 2027-01-01. Title, runtime and poster are from the uploaded files; the video page could not be read before that time.",
    },
    publicationState: "published",
    visibility: "public",
  },
  {
    id: "radar-report-001",
    title: "Is Your Protocol Using the Wrong Price?",
    standfirst: "Radar Report 001",
    description:
      "On December 17, Chainlink's ETH feed on Ethereum was $25.75 below CoinMarketCap. On $1 million of ETH, that is about $17,300. What that means, and three checks that tell you if your protocol is exposed.",
    systemSlug: "sagitta-radar",
    classification: "Report",
    provider: "youtube",
    providerVideoId: "NSzcwtwMIIY",
    sourceUrl: "https://www.youtube.com/watch?v=NSzcwtwMIIY",
    shortUrl: "https://www.youtube.com/shorts/SzDVPiMXmL0",
    channelName: "Sagitta Systems",
    listing: "public",
    duration: "1:33",
    publishedAt: "2026-12-31",
    poster: {
      src: "/watch/radar-report-001.jpg",
      alt: "Thumbnail of Radar Report 001: a cracked golden Ethereum crystal chained to a truck, with the words It looked fine.",
    },
    verification: {
      status: "verified",
      source: "https://www.youtube.com/watch?v=NSzcwtwMIIY (address supplied by the owner, 2026-12-31)",
      lastVerifiedAt: "2026-12-31",
      note:
        "Scheduled on YouTube to become public on 2026-12-31. Title, runtime and poster are from the uploaded files; the video page could not be read before that time.",
    },
    publicationState: "published",
    visibility: "public",
  },
  {
    id: "selun-ai-2026",
    title: "Selun AI - PayPal Hackathon",
    standfirst: "Onchain intelligence, one question away",
    description:
      "Selun AI, Sagitta's conversation-first gateway: ask about crypto in plain language, see the price upfront, pay by PayPal, card, or crypto wallet, and receive a clear, downloadable report. Submitted to the PayPal AI Hackathon.",
    systemSlug: "selun",
    classification: "Demonstration",
    provider: "youtube",
    providerVideoId: "5BEWbgL6U-Y",
    sourceUrl: "https://www.youtube.com/watch?v=5BEWbgL6U-Y",
    channelName: "Sagitta Systems",
    listing: "unlisted",
    duration: "2:36",
    publishedAt: "2026-11-12",
    poster: {
      src: "/watch/selun-ai.jpg",
      alt: "Thumbnail published with the Selun AI - PayPal Hackathon video on YouTube.",
    },
    verification: {
      status: "verified",
      source:
        "https://www.youtube.com/watch?v=5BEWbgL6U-Y (title and channel via YouTube oEmbed; upload time, runtime, and listing from the watch page, 2026-11-16)",
      lastVerifiedAt: "2026-11-16",
      note:
        "Exact title 'Selun AI - PayPal Hackathon' and channel 'Sagitta Systems' from oEmbed. Uploaded 2026-11-12T08:48:04-08:00, 156 seconds (2:36), and marked unlisted, all read from the watch page. The description is Sagitta's own, from the Selun AI newsroom record and the Devpost submission, not a transcription of the narration. The poster is YouTube's own maxres thumbnail, stored locally.",
    },
    publicationState: "published",
    visibility: "public",
  },
  {
    id: "radar-overview-2026",
    title: "Sagitta Radar Overview",
    standfirst: "DeFi Infrastructure Intelligence",
    description:
      "A product overview of Sagitta Radar and how it monitors DeFi infrastructure, identifies relevant changes, records evidence-backed findings, and delivers intelligence to operator workflows.",
    systemSlug: "sagitta-radar",
    classification: "Product Overview",
    provider: "youtube",
    providerVideoId: "KchWMxZIn_g",
    sourceUrl: "https://www.youtube.com/watch?v=KchWMxZIn_g",
    channelName: "Sagitta Systems",
    listing: "unlisted",
    duration: "1:55",
    publishedAt: "2026-08-08",
    poster: {
      src: "/watch/radar-overview.jpg",
      alt: "Thumbnail published with the Sagitta Radar Overview video on YouTube.",
    },
    verification: {
      status: "verified",
      source:
        "https://www.youtube.com/watch?v=KchWMxZIn_g (title and channel resolved via YouTube oEmbed, 2026-08-08) + owner-supplied runtime and date",
      lastVerifiedAt: "2026-08-08",
      note:
        "Exact title 'Sagitta Radar Overview' and channel 'Sagitta Systems' returned by oEmbed, which resolves unlisted videos. The runtime 1:55 and the date 2026-08-08 are owner-supplied approved source information — YouTube publishes no machine-readable duration or upload date for an unlisted video, so neither was read. The poster is YouTube's own maxres thumbnail for this video id, stored locally so nothing is requested from a third-party host on page load. Listed as unlisted: it is not on the Sagitta Labs channel, it is not in any public feed, and no surface presents it as browsable. No newsroom record accompanies it — it is a reusable product media asset, not a publication event.",
    },
    publicationState: "published",
    visibility: "public",
  },
];

// ─── Queries ─────────────────────────────────────────────────────────────────

export const publicVideos = videos.filter(
  (v) => v.visibility === "public" && v.publicationState === "published",
);

export function getVideo(id: string): VideoRecord | undefined {
  return videos.find((v) => v.id === id);
}

/**
 * The page that plays a video: the article carrying it, or its system page.
 */
export function videoPagePath(video: VideoRecord): string {
  const entry = publishedEntries.find((e) => e.videoId === video.id);
  return entry ? newsroomEntryPath(entry) : `/systems/${video.systemSlug}#overview-video`;
}

/**
 * Published product videos belonging to one system, newest first. Report videos
 * are left out: a weekly edition would otherwise replace the system's overview.
 */
export function videosForSystem(slug: string): VideoRecord[] {
  return publicVideos
    .filter((v) => v.systemSlug === slug && v.classification !== "Report")
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}
