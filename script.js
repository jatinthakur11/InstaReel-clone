const reels = [
  {
    ismuted: true,
    username: "travel_with_sam",
    likecount: 23450,
    isliked: false,
    commentcount: 345,
    caption: "Golden hour vibes 🌅✨",
    video: "./reels/video1.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1672322565907-932e7554b1cc?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 120,
    isfollowed: true,
  },
  {
    ismuted: true,
    username: "foodie_amy",
    likecount: 18900,
    isliked: true,
    commentcount: 290,
    caption: "Making creamy pasta 🍝🔥",
    video: "./reels/video2.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1734108215601-8c6138d01c61?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 98,
    isfollowed: false,
  },
  {
    ismuted: true,
    username: "fit_with_lee",
    likecount: 45000,
    isliked: true,
    commentcount: 800,
    caption: "5-minute morning workout 💪🏽",
    video: "./reels/video3.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1710385875809-3456dc37fd7f?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 300,
    isfollowed: true,
  },
  {
    ismuted: true,
    username: "music_john",
    likecount: 67500,
    isliked: false,
    commentcount: 1120,
    caption: "Acoustic cover of your favorite song 🎶",
    video: "./reels/video4.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1678935941669-5396398afc68?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 550,
    isfollowed: false,
  },
  {
    ismuted: true,
    username: "art_by_mia",
    likecount: 32000,
    isliked: true,
    commentcount: 450,
    caption: "Speed painting session 🎨",
    video: "./reels/video5.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1734498806831-6c99754621ca?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 220,
    isfollowed: true,
  },
  {
    ismuted: true,
    username: "daily_pets",
    likecount: 50900,
    isliked: false,
    commentcount: 900,
    caption: "Puppy learning new tricks 🐶❤️",
    video: "./reels/video6.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1747976064491-a5971066c7d1?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 680,
    isfollowed: false,
  },
  {
    ismuted: true,
    username: "tech_spark",
    likecount: 27000,
    isliked: false,
    commentcount: 310,
    caption: "Top 3 apps to boost productivity ⚙️",
    video: "./reels/video7.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1755895005274-21b74e699b87?q=80&w=2326&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 150,
    isfollowed: true,
  },
  {
    ismuted: true,
    username: "nature_lens",
    likecount: 56000,
    isliked: true,
    commentcount: 770,
    caption: "Waterfall in slow motion 🌊📸",
    video: "./reels/video8.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1702635214576-d0ac1440eb37?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 450,
    isfollowed: false,
  },
  {
    ismuted: true,
    username: "lifehacks_j",
    likecount: 23000,
    isliked: false,
    commentcount: 280,
    caption: "3 clever hacks for your kitchen 🧂",
    video: "./reels/video9.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1702635213232-dea8a0f54d7e?q=80&w=2438&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 205,
    isfollowed: true,
  },
  {
    ismuted: true,
    username: "dance_with_zoe",
    likecount: 87000,
    isliked: true,
    commentcount: 1500,
    caption: "Trending dance challenge 🔥🕺",
    video: "./reels/video10.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1703615958933-109b86558e0c?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sharecount: 890,
    isfollowed: false,
  },
];

var allreels = document.querySelector('.allreels')

function addData() {
  var sum = '';
  reels.forEach(function (elem, idx) {
    sum = sum + ` <div class="reel">
                     <video autoplay loop ${elem.ismuted ? 'muted' : ''} src="${elem.video}"></video>
                    <div id='${idx}' class="mute">${elem.ismuted ? '<i class="ri-volume-mute-fill"></i>' : '<i class="ri-volume-up-fill"></i>'}</div>
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userprofile}" alt="">
                            <h4>${elem.username}</h4>
                            <button id='${idx}'  class='Follow' >${elem.isfollowed ? 'Unfollow' : 'Follow'}</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div id='${idx}' class="like">
                            <h4 class="like-icon">${elem.isliked ? '<i class="love ri-heart-fill"></i>' : '<i class="ri-heart-line">'}</i></h4>
                            <h6>${elem.likecount}</h6>
                        </div>
                          <div class="comment">
                            <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentcount}</h6>
                        </div>
                         <div class="share">
                            <h4 class="share-icon"><i class="ri-send-plane-fill"></i></i></h4>
                            <h6>${elem.sharecount}</h6>
                                </div>
                              <div class="menu">
                            <h4 class="menu-icon"><i class="ri-more-2-fill"></i></h4>
                            <h6>98</h6>
                </div>
            </div>
                </div>`
  })

  allreels.innerHTML = sum
}
addData()

allreels.addEventListener('click', function (dets) {

  if (dets.target.className == 'like') {
    if (!reels[dets.target.id].isliked) {
      reels[dets.target.id].likecount++
      reels[dets.target.id].isliked = true
      addData()
    } else {
      reels[dets.target.id].likecount--
      reels[dets.target.id].isliked = false
    }
  }


  if (dets.target.className == 'Follow') {
    if (!reels[dets.target.id].isfollowed) {
      reels[dets.target.id].isfollowed = true

    } else {
      reels[dets.target.id].isfollowed = false

    } addData()
  }


  if (dets.target.className == 'mute') {
    if (!reels[dets.target.id].ismuted) {
      reels[dets.target.id].ismuted = true

    } else {
      reels[dets.target.id].ismuted = false

    }
    addData()
  }

})