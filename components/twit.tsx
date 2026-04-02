/**
 * TweetCard.tsx
 * React Native tweet card component
 * Requires: react-native-svg (for verified badge), expo-image or react-native Image
 */

import React, { useState } from "react";
import {
    Animated,
    Image,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SvgXml } from "react-native-svg"; // optional — remove if not using SVG

// ─── Types ──────────────────────────────────────────────────────────────────

export interface TweetUser {
  id: string;
  displayName: string;
  handle: string; // includes @
  avatarUrl: string;
  isVerified: boolean;
  followerCount: number;
  followerCountFormatted: string;
  bio?: string;
}

export interface TweetMedia {
  type: "image" | "gif" | "video";
  url: string;
  width: number;
  height: number;
  alt?: string;
}

export interface TweetEngagement {
  likes: number;
  likesFormatted: string;
  retweets: number;
  retweetsFormatted: string;
  replies: number;
  repliesFormatted: string;
  views: number;
  viewsFormatted: string;
  bookmarks: number;
  bookmarksFormatted: string;
}

export interface TweetMeta {
  timestamp: { iso: string; relative: string; formatted: string };
  platform: string;
  isReply: boolean;
  replyTo: string | null;
  isPinned: boolean;
  isThread: boolean;
}

export interface Tweet {
  id: string;
  user: TweetUser;
  content: { text: string; hashtags: string[]; media: TweetMedia | null };
  engagement: TweetEngagement;
  meta: TweetMeta;
}

interface TweetCardProps {
  tweet: Tweet;
  onPress?: (tweet: Tweet) => void;
  onUserPress?: (user: TweetUser) => void;
  onLike?: (tweet: Tweet) => void;
  onRetweet?: (tweet: Tweet) => void;
  onReply?: (tweet: Tweet) => void;
  onBookmark?: (tweet: Tweet) => void;
  onShare?: (tweet: Tweet) => void;
  theme?: "light" | "dark";
}

// ─── Theme ──────────────────────────────────────────────────────────────────

const themes = {
  light: {
    bg: "#FFFFFF",
    border: "#EFF3F4",
    text: "#0F1419",
    textMuted: "#536471",
    textLink: "#1D9BF0",
    icon: "#536471",
    iconActive: "#F91880",
    retweetActive: "#00BA7C",
    likeActive: "#F91880",
    bookmarkActive: "#1D9BF0",
    pin: "#536471",
    separator: "#EFF3F4",
    mediaBg: "#F7F9FA",
    verifiedBlue: "#1D9BF0",
    verifiedGold: "#FFD400",
    hoverBg: "rgba(15,20,25,0.03)",
  },
  dark: {
    bg: "#15202B",
    border: "#38444D",
    text: "#F7F9FA",
    textMuted: "#8B98A5",
    textLink: "#1D9BF0",
    icon: "#8B98A5",
    iconActive: "#F91880",
    retweetActive: "#00BA7C",
    likeActive: "#F91880",
    bookmarkActive: "#1D9BF0",
    pin: "#8B98A5",
    separator: "#38444D",
    mediaBg: "#253341",
    verifiedBlue: "#1D9BF0",
    verifiedGold: "#FFD400",
    hoverBg: "rgba(247,249,250,0.03)",
  },
};

// ─── SVG Icons ───────────────────────────────────────────────────────────────

const ReplyIcon = ({ color, size = 18 }: { color: string; size?: number }) => (
  <SvgXml
    width={size}
    height={size}
    xml={`<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.75">
      <path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01z"/>
    </svg>`}
  />
);

const RetweetIcon = ({
  color,
  size = 18,
}: {
  color: string;
  size?: number;
}) => (
  <SvgXml
    width={size}
    height={size}
    xml={`<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.75">
      <path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.932 9.48.568 8.02 4.5 3.88zM19.5 20.12l-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14z"/>
    </svg>`}
  />
);

const LikeIcon = ({
  color,
  filled,
  size = 18,
}: {
  color: string;
  filled?: boolean;
  size?: number;
}) => (
  <SvgXml
    width={size}
    height={size}
    xml={`<svg viewBox="0 0 24 24" fill="${filled ? color : "none"}" stroke="${color}" stroke-width="1.75">
      <path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/>
    </svg>`}
  />
);

const BookmarkIcon = ({
  color,
  filled,
  size = 18,
}: {
  color: string;
  filled?: boolean;
  size?: number;
}) => (
  <SvgXml
    width={size}
    height={size}
    xml={`<svg viewBox="0 0 24 24" fill="${filled ? color : "none"}" stroke="${color}" stroke-width="1.75">
      <path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5z"/>
    </svg>`}
  />
);

const ShareIcon = ({ color, size = 18 }: { color: string; size?: number }) => (
  <SvgXml
    width={size}
    height={size}
    xml={`<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.75">
      <path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/>
    </svg>`}
  />
);

const ViewsIcon = ({ color, size = 16 }: { color: string; size?: number }) => (
  <SvgXml
    width={size}
    height={size}
    xml={`<svg viewBox="0 0 24 24" fill="${color}">
      <path d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"/>
    </svg>`}
  />
);

const PinIcon = ({ color, size = 14 }: { color: string; size?: number }) => (
  <SvgXml
    width={size}
    height={size}
    xml={`<svg viewBox="0 0 24 24" fill="${color}">
      <path d="M7 3h10v2l-2 2v5l2 2v2h-4v5l-1 1-1-1v-5H7v-2l2-2V7L7 5V3z"/>
    </svg>`}
  />
);

const VerifiedBadge = ({
  color = "#1D9BF0",
  size = 18,
}: {
  color?: string;
  size?: number;
}) => (
  <SvgXml
    width={size}
    height={size}
    xml={`<svg viewBox="0 0 24 24" fill="${color}">
      <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91-1.01-1.01-2.52-1.27-3.91-.81-.67-1.31-1.91-2.19-3.34-2.19-1.43 0-2.67.88-3.34 2.19-1.39-.46-2.9-.2-3.91.81-1.01 1.01-1.27 2.52-.81 3.91C2.63 9.33 1.75 10.57 1.75 12c0 1.43.88 2.67 2.19 3.34-.46 1.39-.2 2.9.81 3.91 1.01 1.01 2.52 1.27 3.91.81.67 1.31 1.91 2.19 3.34 2.19 1.43 0 2.67-.88 3.34-2.19 1.39.46 2.9.2 3.91-.81 1.01-1.01 1.27-2.52.81-3.91 1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/>
    </svg>`}
  />
);

// ─── Animated Like Button ────────────────────────────────────────────────────

function LikeButton({
  count,
  isLiked: initialLiked,
  onLike,
  theme: t,
}: {
  count: string;
  isLiked: boolean;
  onLike?: () => void;
  theme: typeof themes.light;
}) {
  const [liked, setLiked] = useState(initialLiked);
  const scale = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    setLiked((prev) => !prev);
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.35,
        useNativeDriver: true,
        speed: 50,
      }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50 }),
    ]).start();
    onLike?.();
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.actionBtn}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <LikeIcon color={liked ? t.likeActive : t.icon} filled={liked} />
      </Animated.View>
      {count !== "0" && (
        <Text
          style={[
            styles.actionCount,
            { color: liked ? t.likeActive : t.textMuted },
          ]}
        >
          {count}
        </Text>
      )}
    </TouchableOpacity>
  );
}

// ─── TweetCard Component ──────────────────────────────────────────────────────

export default function TweetCard({
  tweet,
  onPress,
  onUserPress,
  onLike,
  onRetweet,
  onReply,
  onBookmark,
  onShare,
  theme = "light",
}: TweetCardProps) {
  const t = themes[theme];
  const { user, content, engagement, meta } = tweet;
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isRetweeted, setIsRetweeted] = useState(false);

  const renderText = (text: string) => {
    const parts = text.split(/(#\w+|@\w+|https?:\/\/\S+)/g);
    return (
      <Text style={[styles.tweetText, { color: t.text }]}>
        {parts.map((part, i) => {
          if (/^(#\w+|@\w+|https?:\/\/\S+)$/.test(part)) {
            return (
              <Text key={i} style={{ color: t.textLink }}>
                {part}
              </Text>
            );
          }
          return <React.Fragment key={i}>{part}</React.Fragment>;
        })}
      </Text>
    );
  };

  return (
    <Pressable
      onPress={() => onPress?.(tweet)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: t.bg, borderBottomColor: t.border },
        pressed && { backgroundColor: t.hoverBg },
      ]}
    >
      {/* Pinned banner */}
      {meta.isPinned && (
        <View style={styles.pinnedRow}>
          <PinIcon color={t.pin} />
          <Text style={[styles.pinnedText, { color: t.textMuted }]}>
            Pinned
          </Text>
        </View>
      )}

      {/* Reply context */}
      {meta.isReply && meta.replyTo && (
        <Text style={[styles.replyContext, { color: t.textMuted }]}>
          Replying to <Text style={{ color: t.textLink }}>{meta.replyTo}</Text>
        </Text>
      )}

      <View style={styles.row}>
        {/* Avatar */}
        <View style={styles.avatarCol}>
          <Pressable onPress={() => onUserPress?.(user)}>
            <Image
              source={{ uri: user.avatarUrl }}
              style={[styles.avatar, { borderColor: t.border }]}
            />
          </Pressable>
          {meta.isThread && (
            <View style={[styles.threadLine, { backgroundColor: t.border }]} />
          )}
        </View>

        {/* Content */}
        <View style={styles.contentCol}>
          {/* Header */}
          <View style={styles.headerRow}>
            <Pressable
              onPress={() => onUserPress?.(user)}
              style={styles.userInfo}
            >
              <Text
                style={[styles.displayName, { color: t.text }]}
                numberOfLines={1}
              >
                {user.displayName}
              </Text>
              {user.isVerified && (
                <View style={styles.verifiedBadge}>
                  <VerifiedBadge color={t.verifiedBlue} size={16} />
                </View>
              )}
              <Text
                style={[styles.handle, { color: t.textMuted }]}
                numberOfLines={1}
              >
                {user.handle}
              </Text>
              <Text style={[styles.dot, { color: t.textMuted }]}>·</Text>
              <Text style={[styles.timestamp, { color: t.textMuted }]}>
                {meta.timestamp.relative}
              </Text>
            </Pressable>
          </View>

          {/* Tweet text */}
          {renderText(content.text)}

          {/* Media */}
          {content.media && (
            <View
              style={[styles.mediaContainer, { backgroundColor: t.mediaBg }]}
            >
              <Image
                source={{ uri: content.media.url }}
                style={styles.mediaImage}
                resizeMode="cover"
                accessibilityLabel={content.media.alt}
              />
              {content.media.type === "gif" && (
                <View style={styles.gifBadge}>
                  <Text style={styles.gifText}>GIF</Text>
                </View>
              )}
            </View>
          )}

          {/* Engagement row */}
          <View style={styles.engagementRow}>
            {/* Replies */}
            <TouchableOpacity
              onPress={() => onReply?.(tweet)}
              style={styles.actionBtn}
            >
              <ReplyIcon color={t.icon} />
              {engagement.replies > 0 && (
                <Text style={[styles.actionCount, { color: t.textMuted }]}>
                  {engagement.repliesFormatted}
                </Text>
              )}
            </TouchableOpacity>

            {/* Retweets */}
            <TouchableOpacity
              onPress={() => {
                setIsRetweeted((p) => !p);
                onRetweet?.(tweet);
              }}
              style={styles.actionBtn}
            >
              <RetweetIcon color={isRetweeted ? t.retweetActive : t.icon} />
              {engagement.retweets > 0 && (
                <Text
                  style={[
                    styles.actionCount,
                    { color: isRetweeted ? t.retweetActive : t.textMuted },
                  ]}
                >
                  {engagement.retweetsFormatted}
                </Text>
              )}
            </TouchableOpacity>

            {/* Likes */}
            <LikeButton
              count={engagement.likesFormatted}
              isLiked={false}
              onLike={() => onLike?.(tweet)}
              theme={t}
            />

            {/* Views */}
            <View style={styles.actionBtn}>
              <ViewsIcon color={t.icon} />
              <Text style={[styles.actionCount, { color: t.textMuted }]}>
                {engagement.viewsFormatted}
              </Text>
            </View>

            {/* Bookmark */}
            <TouchableOpacity
              onPress={() => {
                setIsBookmarked((p) => !p);
                onBookmark?.(tweet);
              }}
              style={styles.actionBtn}
            >
              <BookmarkIcon
                color={isBookmarked ? t.bookmarkActive : t.icon}
                filled={isBookmarked}
              />
            </TouchableOpacity>

            {/* Share */}
            <TouchableOpacity
              onPress={() => onShare?.(tweet)}
              style={styles.actionBtn}
            >
              <ShareIcon color={t.icon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  pinnedRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
    gap: 6,
    paddingLeft: 48,
  },
  pinnedText: {
    fontSize: 12,
    fontWeight: "500",
  },
  replyContext: {
    fontSize: 13,
    marginBottom: 4,
    paddingLeft: 48,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  avatarCol: {
    alignItems: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: "#E7E7E7",
  },
  threadLine: {
    width: 2,
    flex: 1,
    marginTop: 4,
    marginBottom: -4,
    borderRadius: 1,
    minHeight: 16,
  },
  contentCol: {
    flex: 1,
    paddingBottom: 8,
  },
  headerRow: {
    marginBottom: 2,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "nowrap",
    gap: 3,
  },
  displayName: {
    fontSize: 15,
    fontWeight: "700",
    flexShrink: 1,
  },
  verifiedBadge: {
    marginRight: 1,
  },
  handle: {
    fontSize: 14,
    flexShrink: 1,
  },
  dot: {
    fontSize: 14,
  },
  timestamp: {
    fontSize: 14,
    flexShrink: 0,
  },
  tweetText: {
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 10,
  },
  mediaContainer: {
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 10,
    aspectRatio: 16 / 9,
    width: "100%",
  },
  mediaImage: {
    width: "100%",
    height: "100%",
  },
  gifBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  gifText: {
    color: "#FFF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  engagementRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
    marginRight: -6,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    padding: 6,
    minWidth: 36,
  },
  actionCount: {
    fontSize: 13,
    fontWeight: "400",
  },
});
