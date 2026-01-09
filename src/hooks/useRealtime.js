import { db } from "../lib/db";
import { id } from "@instantdb/react";

export const useRealtimeFeed = () => {
  const { isLoading, error, data } = db.useQuery({
    reactions: {},
    comments: {},
  });
  return { isLoading, error, data };
};

export const useImageInteractions = (imageId) => {
  const { isLoading, error, data } = db.useQuery({
    reactions: {
      $: {
        where: {
          imageId: imageId,
        },
      },
    },
    comments: {
      $: {
        where: {
          imageId: imageId,
        },
      },
    },
  });
  return { isLoading, error, data };
};

export const addReaction = (imageId, user, emoji) => {
  db.transact(
    db.tx.reactions[id()].update({
      imageId,
      userId: user.id,
      userName: user.name,
      userColor: user.color,
      emoji,
      timestamp: Date.now(),
    })
  );
};

export const removeReaction = (reactionId) => {
    db.transact(db.tx.reactions[reactionId].delete());
}

export const addComment = (imageId, user, text) => {
  db.transact(
    db.tx.comments[id()].update({
      imageId,
      userId: user.id,
      userName: user.name,
      userColor: user.color,
      text,
      timestamp: Date.now(),
    })
  );
};
