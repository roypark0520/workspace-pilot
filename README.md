# Workspace Pilot

[한국어로 읽기](#한국어)

Workspace Pilot remembers a separate window layout for each display setup on your Mac. Keep your editor on one monitor and your browser on another. Unplug your dock to work on your MacBook, then reconnect it to put your open windows back where you left them.

**[See how it works](https://roypark0520.github.io/workspace-pilot/)** · [Download the 0.7.0 beta](https://github.com/roypark0520/workspace-pilot/releases/download/v0.7.0/Workspace-Pilot-0.7.0-EN-KO.zip) · [Report an issue](https://github.com/roypark0520/workspace-pilot/issues)

> This locally signed beta has not been notarized by Apple. If macOS blocks it, stop testing and leave your security settings unchanged.

## Getting started

1. Unzip the download. It includes a DMG and a testing guide in English followed by Korean. Quit any previous version, open the DMG and drag Workspace Pilot into Applications.
2. Launch the app from Applications. Grant Accessibility access so it can read and restore window positions. Screen Recording is not required.
3. Arrange your windows. Wait about 10 seconds for the first snapshot, then choose **Allow Auto Restore**. Repeat once for each display setup, including the MacBook on its own.

## Compatibility

- For Apple Silicon Macs running macOS 26 or 27. Tested on an M4 MacBook running macOS 27.2.1.
- The app restores open standard windows. It won’t reopen closed apps and may skip hidden, minimized or full-screen windows.
- Moving windows between Spaces uses private macOS APIs. With partial support, the app restores window positions and sizes on each display only.

This repository hosts the website and beta downloads. Keep personal and company information, window titles, file names, screenshots and profile backups out of public issues.

**SHA-256 (EN-KO ZIP)** `714a825cbf0ce7b5038269a9b1c85bb8dfea165281a1b081ecf54dc271a36f3e`

---

## 한국어

맥북에 외장 모니터를 연결하거나 분리할 때, 열어 둔 창의 위치와 크기를 화면 구성에 맞춰 복원하는 macOS 앱입니다.

**[소개 및 설치 안내](https://roypark0520.github.io/workspace-pilot/ko.html)** · [0.7.0 베타 다운로드](https://github.com/roypark0520/workspace-pilot/releases/download/v0.7.0/Workspace-Pilot-0.7.0-EN-KO.zip) · [피드백](https://github.com/roypark0520/workspace-pilot/issues)

> Apple 공증 전의 로컬 서명 베타입니다. macOS에서 실행을 차단할 수 있습니다. 차단되면 보안 설정을 바꾸지 말고 사용을 중단해 주세요.

![테스트용 배치가 표시된 Workspace Pilot 개요](overview.png)

## 지원 범위

- Apple Silicon Mac의 macOS 26·27을 테스트 대상으로 합니다. M4 MacBook, macOS 27.2.1에서 시험했습니다.
- 창 배치를 읽고 옮기려면 손쉬운 사용 권한이 필요합니다. 화면 녹화 권한은 요구하지 않습니다.
- 화면 구성마다 자동 복원을 한 번씩 허용합니다. 열린 일반 창이 대상이며, 닫힌 앱이나 숨김·최소화·전체 화면 창에는 제한이 있습니다.
- Spaces 이동은 비공개 API를 사용하며 운영체제와 환경에 따라 제한됩니다. 부분 지원 시 모니터별 위치와 크기만 복원합니다.

## 설치

1. ZIP에서 영문 다음에 한국어가 나오는 테스트 안내서를 확인하세요. 압축을 풀고 DMG를 열어 앱을 응용 프로그램 폴더에 복사하세요.
2. 이전 버전을 종료하고 새 앱을 실행하세요. 첫 화면에서 한국어를 선택하고 안내에 따라 권한을 설정하세요.
3. 일반 창을 배치하고 약 10초간 기다린 뒤 첫 기록이 나타나면 자동 복원을 허용하세요. 독을 연결한 상태와 분리한 상태에서 각각 설정하세요.

ZIP 파일의 SHA-256 값은 `714a825cbf0ce7b5038269a9b1c85bb8dfea165281a1b081ecf54dc271a36f3e`입니다.

이 저장소는 앱 소개 및 설치 파일 배포용입니다. 문제를 제보할 때는 공개 게시판에 창 제목·파일명·화면 캡처·프로필 등 개인 정보나 회사 정보를 올리지 마세요.
