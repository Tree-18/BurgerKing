//화면 크기에 따라 배치 바꾸기
const bodyEl = document.querySelector('body');

// 이부분은 AI의 도움을 받음. innerWidth는 현재 창의 가로 길이임.
// 창 크기 바꿀때마다 같은걸 확인해야돼서 함수로 묶어놓음.
function changeLayout(){
  if(window.innerWidth <= 1200){
    bodyEl.classList.add('small'); //body에 small 클래스 추가
  }else{
    bodyEl.classList.remove('small'); //다시 넓혔을때는 빼줘야함.
  }

  if(window.innerWidth <= 768){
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

changeLayout();
window.addEventListener('resize', changeLayout);



//이벤트 배너
var swiper = new Swiper('.event', {
  loop : true, //마지막꺼 다음에 다시 첫번째꺼
  autoplay : {
    delay : 4000
  },
  slidesPerView : 1, //한번에 보여줄 슬라이드 개수
  pagination : {
    el : '.event .swiper-pagination',
    clickable : true //밑에 점 눌러도 넘어가게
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



//핸드폰 안에 들어가는 화면. 이것도 위에처럼 swiper로 함.
var swiper3 = new Swiper('.screen', {
  loop : true,
  autoplay : {
    delay : 3000
  },
  slidesPerView : 1
});



// 맨 위로 이동
const totopEl = document.querySelector('#to-top');

//새로고침했을때 스크롤이 중간에 있을수도 있으니까 처음에도 확인해줌.
window.onload = function(){
  if(window.scrollY > 500){
    gsap.to(totopEl, .6, {
      opacity: .85,
      display: 'flex'
    });
  }
};

//scrollY는 위에서부터 얼마나 내렸는지. 500px 넘으면 버튼 보이게 함.
//스크롤할때 계속 실행되니까 throttle로 300ms 간격을 둠.
window.addEventListener('scroll', _.throttle(function(){
  if(window.scrollY > 500){
    gsap.to(totopEl, .6, {
      opacity: .85,
      display: 'flex'
    });
  }else{
    gsap.to(totopEl, .6, {
      opacity: 0,
      display: 'none'
    });
  }
}, 300));

// 버튼을 클릭하면 맨 위로 이동
totopEl.addEventListener('click', function(){
  gsap.to(window, .7, {
    scrollTo: 0 //맨위가 0임.
  });
});
