// 이부분은 AI를 사용했습니다! 창 너비에 따라 화면 배치를 바꾸는 부분입니다.
const bodyEl = document.querySelector('body');

// 이부분은 AI를 사용했습니다! AI의 도움을 받아 처음 열 때와 창 크기가 바뀔 때 쓸 코드를 changeLayout 함수로 묶었습니다.
function changeLayout(){
  if(window.innerWidth <= 1200){
    bodyEl.classList.add('small');
  }else{
    bodyEl.classList.remove('small');
  }

  if(window.innerWidth <= 740){
    bodyEl.classList.add('compact');
  }else{
    bodyEl.classList.remove('compact');
  }

  if(window.innerWidth <= 600){
    bodyEl.classList.add('mobile');
  }else{
    bodyEl.classList.remove('mobile');
  }
}

// 이부분은 AI를 사용했습니다! 처음 열 때 함수를 실행하고 창 크기가 바뀔 때마다 다시 실행합니다.
changeLayout();
window.addEventListener('resize', changeLayout);

// 이벤트 배너
var swiper1 = new Swiper('.event', {
  loop : true,
  autoplay : {
    delay : 4000
  },
  slidesPerView : 1,
  pagination : {
    el : '.event .swiper-pagination',
    clickable : true
  }
});

// Why 버거킹
var swiper2 = new Swiper('.why', {
  loop : true,
  autoplay : {
    delay : 3000
  },
  slidesPerView : 1,
  pagination : {
    el : '.why .swiper-pagination',
    clickable : true
  }
});

// 앱 화면
var swiper3 = new Swiper('.screen', {
  loop : true,
  autoplay : {
    delay : 3000
  },
  slidesPerView : 1
});


// 맨 위로 이동
const totopEl = document.querySelector('#to-top');

// 이부분은 AI를 사용했습니다! AI의 도움을 받아 처음 열 때와 스크롤할 때 버튼을 표시할지 확인하는 showTopButton 함수를 만들었습니다.
function showTopButton(){
  if(window.scrollY > 500){
    gsap.to(totopEl, .6, { opacity: .85, display: 'flex' });
  }else{
    gsap.to(totopEl, .6, { opacity: 0, display: 'none' });
  }
}

// 이부분은 AI를 사용했습니다! 페이지가 열릴 때와 스크롤할 때 같은 함수를 연결합니다.
window.onload = showTopButton;
window.addEventListener('scroll', _.throttle(showTopButton, 300));

totopEl.addEventListener('click', function(){
  gsap.to(window, .7, {
    scrollTo: 0
  });
});
