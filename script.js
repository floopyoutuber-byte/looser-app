/*
=========================================================
   LOOSER APP - MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   HELPER: SAVE CURRENT VIDEO
========================================================= */

function saveCurrentVideo(video) {
    localStorage.setItem("currentVideo", JSON.stringify(video));
}


/* =========================================================
   HELPER: GET CURRENT VIDEO
========================================================= */

function getCurrentVideo() {

    const data = localStorage.getItem("currentVideo");

    if (!data) {
        return null;
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        return null;
    }
}


/* =========================================================
   WATCH HISTORY
========================================================= */

function getWatchHistory() {

    const data = localStorage.getItem("watchHistory");

    if (!data) {
        return [];
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}


function saveToWatchHistory(video) {

    if (!video || !video.title) {
        return;
    }

    let history = getWatchHistory();

    /* Remove same video if it already exists */
    history = history.filter(function (item) {
        return item.title !== video.title;
    });

    /* Put newest video first */
    history.unshift(video);

    /* Keep maximum 50 videos */
    history = history.slice(0, 50);

    localStorage.setItem(
        "watchHistory",
        JSON.stringify(history)
    );
}


/* =========================================================
   HOME PAGE VIDEO CARDS
========================================================= */

const videoCards = document.querySelectorAll(".video-card");

videoCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const titleElement = card.querySelector("h3");
        const imageElement = card.querySelector("img");
        const channelIcon = card.querySelector(".channel-icon");
        const durationElement = card.querySelector(".duration");

        const infoParagraphs =
            card.querySelectorAll(".video-info p");


        if (!titleElement) {
            return;
        }


        const video = {

            title: titleElement.textContent.trim(),

            channel:
                infoParagraphs[0]
                    ? infoParagraphs[0].textContent.trim()
                    : "Unknown Channel",

            stats:
                infoParagraphs[1]
                    ? infoParagraphs[1].textContent.trim()
                    : "",

            description:
                "Video description will appear here.",

            icon:
                channelIcon
                    ? channelIcon.textContent.trim()
                    : "L",

            thumbnail:
                imageElement
                    ? imageElement.src
                    : "",

            duration:
                durationElement
                    ? durationElement.textContent.trim()
                    : "0:00"

        };


        saveCurrentVideo(video);

        saveToWatchHistory(video);

        window.location.href = "video.html";

    });

});


/* =========================================================
   WATCH PAGE
========================================================= */

const watchTitle =
    document.getElementById("watchTitle");

const watchChannel =
    document.getElementById("watchChannel");

const watchChannelIcon =
    document.getElementById("watchChannelIcon");

const watchSubscribers =
    document.getElementById("watchSubscribers");

const watchStats =
    document.getElementById("watchStats");

const watchDescription =
    document.getElementById("watchDescription");


if (watchTitle) {

    let video = getCurrentVideo();


    if (!video) {

        video = {

            title: "Learn HTML From Zero",

            channel: "Looser Academy",

            stats: "120K views • 2 days ago",

            description:
                "Learn HTML from the beginning with simple examples.",

            icon: "L",

            thumbnail:
                "https://picsum.photos/500/280?random=1",

            duration: "10:25"

        };

    }


    watchTitle.textContent =
        video.title || "Video Title";


    if (watchChannel) {
        watchChannel.textContent =
            video.channel || "Looser Academy";
    }


    if (watchChannelIcon) {
        watchChannelIcon.textContent =
            video.icon || "L";
    }


    if (watchSubscribers) {
        watchSubscribers.textContent =
            "120K subscribers";
    }


    if (watchStats) {
        watchStats.textContent =
            video.stats || "";
    }


    if (watchDescription) {
        watchDescription.textContent =
            video.description || "";
    }


    /*
       Add video to history when watch page opens.
    */

    saveToWatchHistory(video);

}


/* =========================================================
   LIKE / DISLIKE
========================================================= */

const likeButton =
    document.getElementById("likeButton");

const dislikeButton =
    document.getElementById("dislikeButton");

const likeCount =
    document.getElementById("likeCount");

const dislikeCount =
    document.getElementById("dislikeCount");


if (
    likeButton &&
    dislikeButton &&
    likeCount &&
    dislikeCount
) {

    let liked = false;
    let disliked = false;

    let likes = 0;
    let dislikes = 0;


    likeButton.addEventListener("click", function () {

        if (liked) {

            liked = false;
            likes--;

        } else {

            liked = true;
            likes++;

            if (disliked) {

                disliked = false;
                dislikes--;

            }

        }


        likeCount.textContent = likes;
        dislikeCount.textContent = dislikes;

    });


    dislikeButton.addEventListener("click", function () {

        if (disliked) {

            disliked = false;
            dislikes--;

        } else {

            disliked = true;
            dislikes++;

            if (liked) {

                liked = false;
                likes--;

            }

        }


        likeCount.textContent = likes;
        dislikeCount.textContent = dislikes;

    });

}


/* =========================================================
   SUBSCRIBE
========================================================= */

const subscribeButton =
    document.getElementById("subscribeButton");


if (subscribeButton) {

    let subscribed = false;


    subscribeButton.addEventListener("click", function () {

        subscribed = !subscribed;


        if (subscribed) {

            subscribeButton.textContent =
                "Subscribed";

        } else {

            subscribeButton.textContent =
                "Subscribe";

        }

    });

}


/* =========================================================
   SHARE
========================================================= */

const shareButton =
    document.getElementById("shareButton");


if (shareButton) {

    shareButton.addEventListener("click", function () {

        const video =
            getCurrentVideo();


        if (navigator.clipboard) {

            navigator.clipboard.writeText(
                window.location.href
            ).then(function () {

                alert("Video link copied!");

            }).catch(function () {

                alert(window.location.href);

            });

        } else {

            alert(window.location.href);

        }

    });

}


/* =========================================================
   SAVE VIDEO
========================================================= */

const saveButton =
    document.getElementById("saveButton");


if (saveButton) {

    saveButton.addEventListener("click", function () {

        const video =
            getCurrentVideo();


        if (!video) {
            return;
        }


        let savedVideos = [];


        try {

            savedVideos =
                JSON.parse(
                    localStorage.getItem("savedVideos") || "[]"
                );

        } catch (error) {

            savedVideos = [];

        }


        const alreadySaved =
            savedVideos.some(function (item) {

                return item.title === video.title;

            });


        if (alreadySaved) {

            alert("Video is already saved.");

            return;

        }


        savedVideos.push(video);


        localStorage.setItem(
            "savedVideos",
            JSON.stringify(savedVideos)
        );


        alert("Video saved to Library.");

    });

}


/* =========================================================
   COMMENTS
========================================================= */

const commentInput =
    document.getElementById("commentInput");

const commentButton =
    document.getElementById("commentButton");

const commentsList =
    document.getElementById("commentsList");


if (
    commentInput &&
    commentButton &&
    commentsList
) {

    commentButton.addEventListener("click", function () {

        const text =
            commentInput.value.trim();


        if (!text) {
            return;
        }


        const comment =
            document.createElement("div");

        comment.className =
            "comment-item";


        const avatar =
            document.createElement("div");

        avatar.className =
            "comment-avatar";

        avatar.textContent =
            "U";


        const content =
            document.createElement("div");

        content.className =
            "comment-content";


        const username =
            document.createElement("strong");

        username.textContent =
            "User";


        const message =
            document.createElement("p");

        message.textContent =
            text;


        content.appendChild(username);
        content.appendChild(message);

        comment.appendChild(avatar);
        comment.appendChild(content);


        commentsList.prepend(comment);


        commentInput.value = "";

    });

}


/* =========================================================
   RELATED VIDEOS
========================================================= */

const relatedCards =
    document.querySelectorAll(".related-card");


relatedCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const image =
            card.querySelector("img");


        const video = {

            title:
                card.dataset.title || "Video",

            channel:
                card.dataset.channel || "Channel",

            stats:
                card.dataset.stats || "",

            description:
                "Related video on Looser App.",

            icon:
                card.dataset.icon || "L",

            thumbnail:
                image
                    ? image.src
                    : "",

            duration:
                "0:00"

        };


        saveCurrentVideo(video);

        saveToWatchHistory(video);

        window.location.href =
            "video.html";

    });

});


/* =========================================================
   CHANNEL SUBSCRIBE
========================================================= */

const channelSubscribeButton =
    document.getElementById(
        "channelSubscribeButton"
    );


if (channelSubscribeButton) {

    let subscribed = false;


    channelSubscribeButton.addEventListener(
        "click",
        function () {

            subscribed = !subscribed;


            channelSubscribeButton.textContent =
                subscribed
                    ? "Subscribed"
                    : "Subscribe";

        }
    );

}


/* =========================================================
   CHANNEL TABS
========================================================= */

const channelTabs =
    document.querySelectorAll(".channel-tab");

const videosTab =
    document.getElementById("videosTab");

const shortsTab =
    document.getElementById("shortsTab");

const aboutTab =
    document.getElementById("aboutTab");


channelTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        channelTabs.forEach(function (item) {

            item.classList.remove("active");

        });


        tab.classList.add("active");


        if (videosTab) {
            videosTab.style.display = "none";
        }

        if (shortsTab) {
            shortsTab.style.display = "none";
        }

        if (aboutTab) {
            aboutTab.style.display = "none";
        }


        if (tab.dataset.tab === "videos" && videosTab) {

            videosTab.style.display = "block";

        }


        if (tab.dataset.tab === "shorts" && shortsTab) {

            shortsTab.style.display = "block";

        }


        if (tab.dataset.tab === "about" && aboutTab) {

            aboutTab.style.display = "block";

        }

    });

});


/* =========================================================
   CHANNEL VIDEO CARDS
========================================================= */

const channelVideoCards =
    document.querySelectorAll(
        ".channel-video-card"
    );


channelVideoCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const image =
            card.querySelector("img");

        const duration =
            card.querySelector(
                ".channel-video-thumbnail span"
            );


        const video = {

            title:
                card.dataset.title || "Video",

            channel:
                card.dataset.channel || "Looser Academy",

            stats:
                card.dataset.stats || "",

            description:
                "Video from Looser Academy.",

            icon:
                card.dataset.icon || "L",

            thumbnail:
                image
                    ? image.src
                    : "",

            duration:
                duration
                    ? duration.textContent
                    : "0:00"

        };


        saveCurrentVideo(video);

        saveToWatchHistory(video);

        window.location.href =
            "video.html";

    });

});


/* =========================================================
   LOGIN PAGE
========================================================= */

const togglePassword =
    document.getElementById(
        "togglePassword"
    );


if (togglePassword) {

    togglePassword.addEventListener(
        "click",
        function () {

            const password =
                document.getElementById(
                    "loginPassword"
                );


            if (!password) {
                return;
            }


            if (password.type === "password") {

                password.type = "text";

                togglePassword.textContent =
                    "Hide";

            } else {

                password.type = "password";

                togglePassword.textContent =
                    "Show";

            }

        }
    );

}




/* =========================================================
   FORGOT PASSWORD
========================================================= */

const forgotPassword =
    document.querySelector(
        ".forgot-password a"
    );


if (forgotPassword) {

    forgotPassword.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            alert(
                "Password recovery will be connected with the backend later."
            );

        }
    );

}


/* =========================================================
   SIGNUP PAGE
========================================================= */

const toggleSignupPassword =
    document.getElementById(
        "toggleSignupPassword"
    );

const toggleConfirmPassword =
    document.getElementById(
        "toggleConfirmPassword"
    );


if (toggleSignupPassword) {

    toggleSignupPassword.addEventListener(
        "click",
        function () {

            const password =
                document.getElementById(
                    "signupPassword"
                );


            if (!password) {
                return;
            }


            if (password.type === "password") {

                password.type = "text";

                toggleSignupPassword.textContent =
                    "Hide";

            } else {

                password.type = "password";

                toggleSignupPassword.textContent =
                    "Show";

            }

        }
    );

}


if (toggleConfirmPassword) {

    toggleConfirmPassword.addEventListener(
        "click",
        function () {

            const password =
                document.getElementById(
                    "signupConfirmPassword"
                );


            if (!password) {
                return;
            }


            if (password.type === "password") {

                password.type = "text";

                toggleConfirmPassword.textContent =
                    "Hide";

            } else {

                password.type = "password";

                toggleConfirmPassword.textContent =
                    "Show";

            }

        }
    );

}


const signupForm =
    document.getElementById("signupForm");


if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById(
                    "signupName"
                ).value.trim();


            const username =
                document.getElementById(
                    "signupUsername"
                ).value.trim();


            const email =
                document.getElementById(
                    "signupEmail"
                ).value.trim();


            const password =
                document.getElementById(
                    "signupPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "signupConfirmPassword"
                ).value;


            const message =
                document.getElementById(
                    "signupMessage"
                );


            if (
                !name ||
                !username ||
                !email ||
                !password ||
                !confirmPassword
            ) {

                if (message) {

                    message.textContent =
                        "Please fill in all fields.";

                }

                return;

            }


            if (password !== confirmPassword) {

                if (message) {

                    message.textContent =
                        "Passwords do not match.";

                }

                return;

            }


            if (message) {

                message.textContent =
                    "Account information is valid. Backend registration will be connected later.";

            }

        }
    );

}


/* =========================================================
   UPLOAD PAGE
========================================================= */

const videoFile =
    document.getElementById("videoFile");

const videoFileName =
    document.getElementById("videoFileName");

const videoPreviewSection =
    document.getElementById(
        "videoPreviewSection"
    );

const uploadVideoPreview =
    document.getElementById(
        "uploadVideoPreview"
    );

const thumbnailFile =
    document.getElementById("thumbnailFile");

const thumbnailFileName =
    document.getElementById(
        "thumbnailFileName"
    );

const thumbnailPreview =
    document.getElementById(
        "thumbnailPreview"
    );

const thumbnailPlaceholder =
    document.getElementById(
        "thumbnailPlaceholder"
    );

const publishVideoButton =
    document.getElementById(
        "publishVideoButton"
    );

const cancelUploadButton =
    document.getElementById(
        "cancelUploadButton"
    );

const uploadMessage =
    document.getElementById(
        "uploadMessage"
    );

const videoTitleInput =
    document.getElementById(
        "videoTitle"
    );

const videoDescriptionInput =
    document.getElementById(
        "videoDescription"
    );

const videoCategory =
    document.getElementById(
        "videoCategory"
    );

const videoTags =
    document.getElementById(
        "videoTags"
    );

const allowComments =
    document.getElementById(
        "allowComments"
    );


/* Video file */

if (videoFile) {

    videoFile.addEventListener(
        "change",
        function () {

            const file =
                this.files[0];


            if (!file) {
                return;
            }


            if (videoFileName) {

                videoFileName.textContent =
                    "Selected: " + file.name;

            }


            if (uploadVideoPreview) {

                uploadVideoPreview.src =
                    URL.createObjectURL(file);

            }


            if (videoPreviewSection) {

                videoPreviewSection.style.display =
                    "block";

            }

        }
    );

}


/* Thumbnail file */

if (thumbnailFile) {

    thumbnailFile.addEventListener(
        "change",
        function () {

            const file =
                this.files[0];


            if (!file) {
                return;
            }


            if (thumbnailFileName) {

                thumbnailFileName.textContent =
                    "Selected: " + file.name;

            }


            if (thumbnailPreview) {

                thumbnailPreview.src =
                    URL.createObjectURL(file);

                thumbnailPreview.style.display =
                    "block";

            }


            if (thumbnailPlaceholder) {

                thumbnailPlaceholder.style.display =
                    "none";

            }

        }
    );

}



/* Publish */

if (publishVideoButton) {

    publishVideoButton.addEventListener(
        "click",
        async function () {

            const video =
                videoFile
                    ? videoFile.files[0]
                    : null;

            const thumbnail =
                thumbnailFile
                    ? thumbnailFile.files[0]
                    : null;

            const title =
                videoTitleInput
                    ? videoTitleInput.value.trim()
                    : "";

            const description =
                videoDescriptionInput
                    ? videoDescriptionInput.value.trim()
                    : "";

            const category =
                videoCategory
                    ? videoCategory.value
                    : "";

            const tags =
                videoTags
                    ? videoTags.value.trim()
                    : "";

            const visibility =
                document.querySelector(
                    'input[name="visibility"]:checked'
                );

            if (!video) {
                showUploadMessage(
                    "Please select a video file."
                );
                return;
            }

            if (!title) {
                showUploadMessage(
                    "Please enter a video title."
                );
                return;
            }

            if (!description) {
                showUploadMessage(
                    "Please enter a video description."
                );
                return;
            }

            if (!category) {
                showUploadMessage(
                    "Please select a category."
                );
                return;
            }

            if (!thumbnail) {
                showUploadMessage(
                    "Please select a thumbnail."
                );
                return;
            }

            if (!visibility) {
                showUploadMessage(
                    "Please select video visibility."
                );
                return;
            }

            // Prepare actual video upload data
            const formData = new FormData();

            formData.append("video", video);
            formData.append("thumbnail", thumbnail);
            formData.append("title", title);
            formData.append("description", description);
            formData.append("category", category);
formData.append("tags", tags);
formData.append("visibility", visibility.value);
formData.append("allowComments", allowComments ? allowComments.checked : true);
            const userData =
                JSON.parse(
                    localStorage.getItem("looserUser") || "null"
                );

            formData.append(
                "uploader",
                userData ? userData.name : "User"
            );

            publishVideoButton.disabled = true;

            showUploadMessage(
                "Uploading video... Please wait."
            );

            try {

                const response = await fetch(
                    "http://localhost:3000/api/videos/upload",
                    {
                        method: "POST",
                        body: formData
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Video upload failed."
                    );
                }

                localStorage.setItem(
                    "lastUploadedVideo",
                    JSON.stringify({
                        title: title,
                        description: description,
                        category: category,
                        tags: tags,
                        visibility: visibility.value,
                        videoId: data.video._id
                    })
                );

                showUploadMessage(
                    "Video uploaded successfully!"
                );

                console.log(
                    "Uploaded video:",
                    data.video
                );

            } catch (error) {

                console.error("Upload error:", error);

                showUploadMessage(
                    error.message === "Failed to fetch"
                        ? "Backend se connection nahi ho raha. Server check karo."
                        : error.message
                );

            } finally {

                publishVideoButton.disabled = false;

            }

        }
    );

}


function showUploadMessage(message) {

    if (!uploadMessage) {
        return;
    }

    uploadMessage.style.display =
        "block";

    uploadMessage.textContent =
        message;

}


/* Cancel Upload */

if (cancelUploadButton) {

    cancelUploadButton.addEventListener(
        "click",
        function () {

            if (videoFile) {
                videoFile.value = "";
            }

            if (videoFileName) {
                videoFileName.textContent = "";
            }

            if (uploadVideoPreview) {
                uploadVideoPreview.src = "";
            }

            if (videoPreviewSection) {
                videoPreviewSection.style.display =
                    "none";
            }


            if (thumbnailFile) {
                thumbnailFile.value = "";
            }

            if (thumbnailFileName) {
                thumbnailFileName.textContent = "";
            }

            if (thumbnailPreview) {

                thumbnailPreview.src = "";

                thumbnailPreview.style.display =
                    "none";

            }


            if (thumbnailPlaceholder) {

                thumbnailPlaceholder.style.display =
                    "flex";

            }


            if (videoTitleInput) {
                videoTitleInput.value = "";
            }

            if (videoDescriptionInput) {
                videoDescriptionInput.value = "";
            }

            if (videoCategory) {
                videoCategory.value = "";
            }

            if (videoTags) {
                videoTags.value = "";
            }


            if (allowComments) {
                allowComments.checked = true;
            }


            const publicOption =
                document.querySelector(
                    'input[name="visibility"][value="public"]'
                );


            if (publicOption) {
                publicOption.checked = true;
            }


            if (uploadMessage) {

                uploadMessage.textContent = "";

                uploadMessage.style.display =
                    "none";

            }

        }
    );

}


/* =========================================================
   HISTORY PAGE
========================================================= */

const historyList =
    document.getElementById("historyList");

const clearHistoryButton =
    document.getElementById(
        "clearHistoryButton"
    );


function displayWatchHistory() {

    if (!historyList) {
        return;
    }


    const history =
        getWatchHistory();


    if (history.length === 0) {

        historyList.innerHTML = `

            <div class="history-empty">

                <div class="history-empty-icon">
                    🕐
                </div>

                <h2>
                    Your watch history is empty
                </h2>

                <p>
                    Videos you watch will appear here.
                </p>

            </div>

        `;

        return;

    }


    historyList.innerHTML = "";


    history.forEach(function (video) {

        const item =
            document.createElement("div");


        item.className =
            "history-item";


        item.innerHTML = `

            <div class="history-thumbnail">

                <img
                    src="${video.thumbnail || ""}"
                    alt="${video.title || "Video"}"
                >

                <span class="duration">
                    ${video.duration || "0:00"}
                </span>

            </div>


            <div class="history-info">

                <h3>
                    ${video.title || "Video"}
                </h3>

                <p class="history-channel">
                    ${video.channel || "Unknown Channel"}
                </p>

                <p class="history-stats">
                    ${video.stats || ""}
                </p>

            </div>

        `;


        item.addEventListener(
            "click",
            function () {

                saveCurrentVideo(video);

                window.location.href =
                    "video.html";

            }
        );


        historyList.appendChild(item);

    });

}


/* Clear History */

if (clearHistoryButton) {

    clearHistoryButton.addEventListener(
        "click",
        function () {

            const history =
                getWatchHistory();


            if (history.length === 0) {
                return;
            }


            const confirmed =
                confirm(
                    "Are you sure you want to clear your watch history?"
                );


            if (!confirmed) {
                return;
            }


            localStorage.removeItem(
                "watchHistory"
            );


            displayWatchHistory();

        }
    );

}


if (historyList) {
    displayWatchHistory();
}


/* =========================================================
   LOGIN BUTTON
========================================================= */

const loginButtons =
    document.querySelectorAll(
        ".login-button"
    );


loginButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            window.location.href =
                "login.html";

        }
    );

});


/* =========================================================
   LOGO
========================================================= */

const logos =
    document.querySelectorAll(".logo");


logos.forEach(function (logo) {

    logo.style.cursor =
        "pointer";


    logo.addEventListener(
        "click",
        function () {

            window.location.href =
                "index.html";

        }
    );

});


/* =========================================================
   SIDEBAR NAVIGATION
========================================================= */

const sidebarItems =
    document.querySelectorAll(
        ".sidebar-item"
    );


sidebarItems.forEach(function (item) {

    item.addEventListener(
        "click",
        function (event) {

            event.preventDefault();


            const text =
                item.textContent
                    .trim()
                    .toLowerCase();


            if (text.includes("home")) {

                window.location.href =
                    "index.html";

            }

            else if (text.includes("trending")) {

                window.location.href =
                    "trending.html";

            }

            else if (text.includes("subscriptions")) {

                window.location.href =
                    "subscriptions.html";

            }

            else if (text.includes("library")) {

                window.location.href =
                    "library.html";

            }

            else if (text.includes("history")) {

                window.location.href =
                    "history.html";

            }

            else if (text.includes("liked")) {

                window.location.href =
                    "liked.html";

            }

            else if (text.includes("music")) {

                window.location.href =
                    "music.html";

            }

            else if (text.includes("gaming")) {

                window.location.href =
                    "gaming.html";

            }

            else if (text.includes("news")) {

                window.location.href =
                    "news.html";

            }

        }
    );

});


/* =========================================================
   FINISHED
========================================================= */

console.log("Looser App JavaScript loaded successfully.");

/* =========================================
   LOOSER APP SEARCH FIX
========================================= */

(function () {
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.querySelector(".search-button");
    const suggestionsBox = document.querySelector(".search-suggestions");

    if (!searchInput) {
        console.log("Search input not found on this page.");
        return;
    }

    const defaultSuggestions = [
        "Learn HTML From Zero",
        "JavaScript Beginner Tutorial",
        "How To Make A Website",
        "Python Programming Course",
        "CSS Complete Tutorial",
        "Web Development Roadmap"
    ];

    function getCards() {
        return Array.from(
            document.querySelectorAll(
                ".video-card, .channel-video-card"
            )
        );
    }

    function getCardText(card) {
        return card.textContent.toLowerCase();
    }

    
function getCardText(card) {
    const title = card.querySelector("h3");
    const fullText = card.textContent || "";

    return (
        (title ? title.textContent : "") +
        " " +
        fullText
    )
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim();
}

function filterVideos(query) {
    const cards = getCards();
    const searchText = query
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim();

    let found = 0;

    cards.forEach(function (card) {
        const cardText = getCardText(card);
        const matches =
            !searchText || cardText.includes(searchText);

        card.style.display = matches ? "" : "none";

        if (matches) {
            found++;
        }
    });

    let message = document.getElementById("searchNoResults");

    if (!message) {
        message = document.createElement("p");
        message.id = "searchNoResults";
        message.textContent = "No videos found.";
        message.style.padding = "20px";
        message.style.textAlign = "center";

        const container =
            document.querySelector(".video-grid") ||
            document.querySelector(".channel-video-grid");

        if (container) {
            container.parentNode.insertBefore(
                message,
                container.nextSibling
            );
        }
    }

    message.style.display =
        searchText && found === 0 ? "block" : "none";

    return cards.length > 0;
}


    function performSearch() {
        const query = searchInput.value.trim();

        if (!query) {
            filterVideos("");
            if (suggestionsBox) {
                suggestionsBox.style.display = "none";
            }
            return;
        }

        const hasCardsOnPage = filterVideos(query);

        if (!hasCardsOnPage) {
            window.location.href =
                "index.html?search=" + encodeURIComponent(query);
        }

        if (suggestionsBox) {
            suggestionsBox.style.display = "none";
        }
    }

    function showSuggestions() {
        if (!suggestionsBox) return;

        const query = searchInput.value.trim().toLowerCase();

        suggestionsBox.innerHTML = "";

        if (!query) {
            suggestionsBox.style.display = "none";
            return;
        }

        const titles = new Set(defaultSuggestions);

        getCards().forEach(function (card) {
            const title = card.querySelector("h3");

            if (title) {
                titles.add(title.textContent.trim());
            }
        });

        const matches = Array.from(titles).filter(function (title) {
            return title.toLowerCase().includes(query);
        }).slice(0, 8);

        if (matches.length === 0) {
            suggestionsBox.style.display = "none";
            return;
        }

        matches.forEach(function (title) {
            const item = document.createElement("div");

            item.textContent = title;
            item.style.padding = "10px 12px";
            item.style.cursor = "pointer";

            item.addEventListener("mouseenter", function () {
                item.style.background = "#eeeeee";
            });

            item.addEventListener("mouseleave", function () {
                item.style.background = "";
            });

            item.addEventListener("click", function () {
                searchInput.value = title;
                performSearch();
            });

            suggestionsBox.appendChild(item);
        });

        suggestionsBox.style.display = "block";
    }

    searchInput.addEventListener("input", showSuggestions);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            performSearch();
        }

       
    if (event.key === "ArrowDown") {
        
            const firstSuggestion = suggestionsBox
                ? suggestionsBox.querySelector("div")
                : null;

            if (firstSuggestion) {
                firstSuggestion.click();
            }
        }
    });

    if (searchButton) {
        searchButton.addEventListener("click", performSearch);
    }

    const params = new URLSearchParams(window.location.search);
    const searchQuery = params.get("search");

    if (searchQuery) {
        searchInput.value = searchQuery;
        performSearch();
    }
})();

/* =====================================
  
/* =====================================
   LOOSER APP - REGISTRATION SYSTEM
===================================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;
        const message = document.getElementById("registerMessage");
        const registerButton = document.getElementById("registerButton");

        message.textContent = "Creating account...";
        message.style.color = "blue";
        registerButton.disabled = true;

        try {
            const response = await fetch("http://localhost:3000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed.");

                
            }

            message.textContent = "Account created successfully! Opening login...";
            message.style.color = "green";

            window.setTimeout(function () {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {
            message.textContent =
                error.message === "Failed to fetch"
                    ? "Backend se connection nahi ho raha. Server check karo."
                    : error.message;

            message.style.color = "red";

        } finally {
            registerButton.disabled = false;
        }
    });
}
/* =====================================
   LOOSER APP - LOGIN BACKEND
===================================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");
        const loginButton = loginForm.querySelector('button[type="submit"]');

        message.textContent = "Logging in...";
        message.style.color = "blue";
        loginButton.disabled = true;

        try {
            const response = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed.");
            }

            localStorage.setItem("looserUser", JSON.stringify(data.user));
            localStorage.setItem("looserToken", data.token);
            message.textContent = "Login successful! Welcome, " + data.user.name + ".";
            message.style.color = "green";

            window.setTimeout(function () {
                window.location.href = "index.html";
            }, 1000);

        } catch (error) {
            message.textContent =
                error.message === "Failed to fetch"
                    ? "Backend se connection nahi ho raha. Server check karo."
                    : error.message;

            message.style.color = "red";

        } finally {
            loginButton.disabled = false;
        }
    });
}
