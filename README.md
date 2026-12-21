# Workspace Pilot

[한국어로 읽기](#한국어)

Workspace Pilot remembers a separate window layout for each display setup on your Mac. Keep your editor on one monitor and your browser on another. Unplug your dock to work on your MacBook, then reconnect it to put your open windows back where you left them.

**[See how it works](https://roypark0520.github.io/workspace-pilot/)** · [Download the 0.7.6 beta](https://github.com/roypark0520/workspace-pilot/releases/download/v0.7.6/Workspace-Pilot-0.7.6-macOS-arm64.zip) · [Report an issue](https://github.com/roypark0520/workspace-pilot/issues)

[![See six windows return to three displays and learn how to enable auto restore](media/pilot-en.jpg)](https://roypark0520.github.io/workspace-pilot/#video)

**[▶ Watch the 34-second tour](https://roypark0520.github.io/workspace-pilot/#video)** · [Download MP4](https://github.com/roypark0520/workspace-pilot/raw/refs/heads/main/media/pilot-en.mp4)

> The app is signed with Developer ID and notarized by Apple. If window controls stop working after the update, review Accessibility permissions.

**Updates in 0.7.6** · Install this version manually once. Under Settings → App updates, you can check for and install signed updates. Daily GitHub checks are on by default, with your previous choice preserved. Automatic installation is off by default.

## Getting started

1. Quit the old version, unzip the download and drag Workspace Pilot into Applications.
2. Launch the app from Applications. Review window control permissions. On macOS 27.3, see [System & App Protection Override](https://support.apple.com/en-us/149699). Limit access to the apps you need where possible. Screen Recording is not required.
3. Arrange your windows. Wait about 10 seconds for the first snapshot, then choose **Allow Auto Restore**. Repeat once for each display setup, including the MacBook on its own.

## New in 0.7.5

After a quick dock reconnect or screen unlock, Workspace Pilot rechecks the display setup. It looks twice more for windows that appear late and restores only those it can match. Simulated tests covered delayed windows. Physical dock cycling still needs testing.

## New in 0.7.4

Run the test in **Diagnostics**. If the native Spaces test fails, an optional Mission Control mode can restore desktops on dock changes. It is off by default and limited to macOS 27.3 build 26C62 on Mac16,1 with five internal desktops, or four internal plus one on the L32p-30 and two on the Dell P2723D. Only regular desktops qualify. Choose **Remember Current Layout** for each setup. A window may briefly cross displays and the pointer can move on a single display. Input may interrupt the restore.

Seven test windows on three displays passed restore and undo. Dock events were simulated. Physical unplugging and single-display movement still need testing in this version.

## Compatibility

- For Apple Silicon Macs running macOS 26 or 27. Tested on an M4 MacBook running macOS 27.3.
- The app restores open standard windows. It won’t reopen closed apps and may skip hidden, minimized or full-screen windows.
- Moving windows between Spaces uses private macOS APIs. Without assistance in Displays only mode, the app restores window positions and sizes on each display only.

This repository hosts the website and beta downloads. Keep personal and company information, window titles, file names, screenshots and profile backups out of public issues.

**SHA-256 (EN-KO ZIP)** `6493ff81b9cd9cf1cb0b117c98b5b275f81e09d59960455e83e5a95b38d0b4dd`

---

## 한국어

맥북에 외장 모니터를 연결하거나 분리할 때, 열어 둔 창의 위치와 크기를 화면 구성에 맞춰 복원하는 macOS 앱입니다.

**[소개 및 설치 안내](https://roypark0520.github.io/workspace-pilot/ko.html)** · [0.7.6 베타 다운로드](https://github.com/roypark0520/workspace-pilot/releases/download/v0.7.6/Workspace-Pilot-0.7.6-macOS-arm64.zip) · [피드백](https://github.com/roypark0520/workspace-pilot/issues)

[![창 6개를 세 화면에 복원하고 자동 복원을 설정하는 방법](media/pilot-ko.jpg)](https://roypark0520.github.io/workspace-pilot/ko.html#video)

**[▶ 한국어 소개 영상 보기 · 34초](https://roypark0520.github.io/workspace-pilot/ko.html#video)** · [MP4 다운로드](https://github.com/roypark0520/workspace-pilot/raw/refs/heads/main/media/pilot-ko.mp4)

**0.7.6 업데이트** · 이번 버전은 한 번 직접 설치해 주세요. 이후 설정 → 앱 업데이트에서 새 버전을 확인하고 설치할 수 있습니다. 기본적으로 매일 GitHub에서 확인하며 기존 선택은 유지합니다. 자동 설치는 직접 켤 수 있습니다.

> 앱은 Developer ID 서명과 Apple 공증을 마쳤습니다. 업데이트 후 창 제어가 작동하지 않으면 손쉬운 사용 권한을 확인하세요.

![테스트용 배치가 표시된 Workspace Pilot 개요](overview.png)

## 0.7.5 변경 사항

독을 빠르게 다시 연결하거나 잠금을 해제하면 모니터 구성을 다시 확인합니다. 늦게 나타나는 창을 두 번 더 찾아 일치한 창만 복원합니다. 늦게 나타나는 창은 모의 시험했고, 실제 독 탈착은 추가 확인이 필요합니다.

## 0.7.4 변경 사항

**진단**에서 기본 데스크탑 이동 검사가 실패하면 일부 환경에서 Mission Control을 통한 독 전환 자동 복원을 켤 수 있습니다. 기본값은 꺼짐입니다. macOS 27.3 빌드 26C62, Mac16,1에서 내장 5개 또는 내장 4개와 L32p-30 1개, DELL P2723D 2개의 일반 데스크탑 구성에 한정됩니다. 화면 구성별로 **현재 배치를 자동 기록에 추가**하세요. 창이 다른 화면을 잠시 거치거나 단일 화면에서 포인터가 움직일 수 있습니다. 입력하면 도중에 멈출 수 있습니다.

모니터 3대에서 시험 창 7개의 복원과 실행 취소를 확인했습니다. 독 전환 이벤트는 모의 시험했습니다. 실제 케이블 탈착과 이번 버전의 단일 화면 이동은 추가 확인이 필요합니다.

## 지원 범위

- Apple Silicon Mac의 macOS 26·27을 테스트 대상으로 합니다. M4 MacBook, macOS 27.3에서 시험했습니다.
- 창 제어 권한이 필요합니다. macOS 27.3에서는 [시스템 및 앱 보호 기능 오버라이드](https://support.apple.com/ko-kr/149699)에서 가능하면 필요한 앱만 허용하세요. 화면 녹화 권한은 요구하지 않습니다.
- 화면 구성마다 자동 복원을 한 번씩 허용합니다. 열린 일반 창이 대상이며, 닫힌 앱이나 숨김·최소화·전체 화면 창에는 제한이 있습니다.
- Spaces 이동은 비공개 API를 사용하며 운영체제와 환경에 따라 제한됩니다. 보조 이동을 사용하지 않는 부분 지원 환경에서는 모니터별 위치와 크기만 복원합니다.

## 설치

1. 이전 버전을 종료한 뒤 압축을 풀고 앱을 응용 프로그램 폴더에 복사하세요.
2. 응용 프로그램 폴더에서 새 앱을 실행하세요. 첫 화면에서 한국어를 선택하고 안내에 따라 권한을 설정하세요.
3. 일반 창을 배치하고 약 10초간 기다린 뒤 첫 기록이 나타나면 자동 복원을 허용하세요. 독을 연결한 상태와 분리한 상태에서 각각 설정하세요.

ZIP 파일의 SHA-256 값은 `6493ff81b9cd9cf1cb0b117c98b5b275f81e09d59960455e83e5a95b38d0b4dd`입니다.

이 저장소는 앱 소개 및 설치 파일 배포용입니다. 문제를 제보할 때는 공개 게시판에 창 제목·파일명·화면 캡처·프로필 등 개인 정보나 회사 정보를 올리지 마세요.
