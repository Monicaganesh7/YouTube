import React, { useEffect, useState } from "react";
import { API_KEY } from "../utils/constants";
import { addCommentData } from "../utils/commentSlice";
import { useDispatch, useSelector } from "react-redux";

const Comments = ({ videoId }) => {
  const dispatch = useDispatch();

  const comments = useSelector(
    (store) => store.commentData.commentData
  );

  const [openReplyId, setOpenReplyId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (videoId) {
      fetchComments();
    }
  }, [videoId]);

  const fetchComments = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&videoId=${videoId}&maxResults=20&key=${API_KEY}`
      );

      const json = await response.json();

      dispatch(addCommentData(json.items || []));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-8 space-y-6 animate-pulse">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200"></div>

            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded w-40 mb-3"></div>

              <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>

              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!comments || comments.length === 0) {
    return (
      <div className="mt-10 bg-gray-100 rounded-xl p-8 text-center text-gray-600">
        No comments found.
      </div>
    );
  }

  return (
    <div className="mt-10 w-full">

      <h2 className="text-xl sm:text-2xl font-bold mb-8">
        {comments.length} Comments
      </h2>

      <div className="space-y-8">

        {comments.map((comment) => {

          const snippet =
            comment?.snippet?.topLevelComment?.snippet;

          return (
            <div
              key={comment.id}
              className="flex gap-3 sm:gap-4"
            >

              <img
                src={snippet?.authorProfileImageUrl}
                alt={snippet?.authorDisplayName}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full shrink-0"
              />

              <div className="flex-1 min-w-0">

                <h3 className="font-semibold text-sm">
                  {snippet?.authorDisplayName}
                </h3>

                <p
                  className="mt-2 text-sm sm:text-[15px] leading-6 break-words"
                  dangerouslySetInnerHTML={{
                    __html: snippet?.textDisplay,
                  }}
                />

                <div className="flex flex-wrap items-center gap-5 mt-3 text-sm text-gray-600">

                  <span className="hover:text-black cursor-pointer">
                    👍 {snippet?.likeCount}
                  </span>

                  {comment?.snippet?.totalReplyCount > 0 && (
                    <button
                      onClick={() =>
                        setOpenReplyId(
                          openReplyId === comment.id
                            ? null
                            : comment.id
                        )
                      }
                      className="text-blue-600 font-medium hover:text-blue-800"
                    >
                      {openReplyId === comment.id
                        ? "▲ Hide"
                        : "▼ View"}{" "}
                      {comment.snippet.totalReplyCount} Replies
                    </button>
                  )}

                </div>

                {openReplyId === comment.id &&
                  comment?.replies?.comments?.length > 0 && (

                    <div className="mt-5 ml-2 sm:ml-4 border-l-2 border-gray-300 pl-4 sm:pl-5 space-y-5">

                      {comment.replies.comments.map((reply) => {

                        const r = reply.snippet;

                        return (
                          <div
                            key={reply.id}
                            className="flex gap-3"
                          >

                            <img
                              src={r.authorProfileImageUrl}
                              alt={r.authorDisplayName}
                              className="w-8 h-8 rounded-full shrink-0"
                            />

                            <div className="min-w-0">

                              <h4 className="font-semibold text-sm">
                                {r.authorDisplayName}
                              </h4>

                              <p
                                className="mt-1 text-sm break-words"
                                dangerouslySetInnerHTML={{
                                  __html: r.textDisplay,
                                }}
                              />

                              <p className="mt-2 text-xs text-gray-500">
                                👍 {r.likeCount}
                              </p>

                            </div>

                          </div>
                        );

                      })}

                    </div>

                  )}

              </div>

            </div>
          );

        })}

      </div>

    </div>
  );
};

export default Comments;