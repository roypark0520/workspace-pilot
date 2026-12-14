const english = document.documentElement.lang === 'en'
const displayCounts = english ? ['1 display', '3 displays'] : ['디스플레이 1대', '디스플레이 3대']
const demo = document.querySelector('#demo')
document.querySelectorAll('[data-mode]').forEach(button => {
  button.onclick = () => {
    const mobile = button.dataset.mode === 'mobile'
    demo.classList.toggle('mobile', mobile)
    document.querySelector('#count').textContent = displayCounts[mobile ? 0 : 1]
    document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(button === b)))
  }
})
const descriptions = english ? {
  overview:'Overview showing three displays and the latest snapshot',
  displays:'Setup showing the arrangement of HiDPI displays',
  settings:'Settings for restore alerts and the setup guide'
} : {
  overview:'개요에서 세 모니터의 위치와 마지막 자동 기록을 확인하는 화면',
  displays:'첫 설정에서 HiDPI 디스플레이의 배치를 확인하는 화면',
  settings:'자동 복원 알림과 첫 설정 안내를 고르는 화면'
}
document.querySelectorAll('[data-shot]').forEach(button => {
  button.onclick = () => {
    const key = button.dataset.shot
    const shot = document.querySelector('#shot')
    shot.src = shot.parentElement.href = key + '.png'
    shot.alt = descriptions[key]
    document.querySelectorAll('[data-shot]').forEach(b => b.setAttribute('aria-pressed', String(button === b)))
  }
})
