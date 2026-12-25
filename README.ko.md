<div align="center">

<img src="https://raw.githubusercontent.com/elfenomenokim/pi-ask-tool/main/docs/logo.svg" width="96" height="96" alt="pi-ask-tool logo">

# pi-ask-tool

**Pi 에이전트가 짐작하지 않고 나에게 물어보게 합니다.**

[English](https://github.com/elfenomenokim/pi-ask-tool/blob/main/README.md) · [설치](#설치) · [처음 쓰기](#처음-쓰기) · [참고 문서](https://github.com/elfenomenokim/pi-ask-tool/blob/main/docs/ko/reference.md)

[![npm](https://img.shields.io/npm/v/pi-ask-tool?label=npm)](https://www.npmjs.com/package/pi-ask-tool)
[![tests](https://github.com/elfenomenokim/pi-ask-tool/actions/workflows/tests.yml/badge.svg)](https://github.com/elfenomenokim/pi-ask-tool/actions/workflows/tests.yml)
[![license](https://img.shields.io/github/license/elfenomenokim/pi-ask-tool)](https://github.com/elfenomenokim/pi-ask-tool/blob/main/LICENSE)

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/elfenomenokim/pi-ask-tool/main/docs/diagrams/flow.ko.dark.png">
    <img src="https://raw.githubusercontent.com/elfenomenokim/pi-ask-tool/main/docs/diagrams/flow.ko.light.png" width="560" alt="에이전트가 일하다가 결정할 일을 만납니다. 2~6개 중 하나를 고르거나, 예/아니요로 답하거나, 직접 씁니다. 답은 글로 에이전트에게 돌아갑니다. 화면이 없으면 스스로 정하고 무엇을 가정했는지 밝히라고 알려 줍니다.">
  </picture>
</p>

코딩 에이전트는 일하다가 나만 정할 수 있는 문제를 만납니다. [Pi](https://pi.dev)에는 질문 창이 있지만, 에이전트가 바로 부를 수 있는 도구는 켜져 있지 않습니다. 이 작은 확장은 `ask`라는 도구를 더합니다.

이럴 때 씁니다.

- 어떤 데이터베이스를 쓸지처럼, 선택지 2~6개 가운데 골라 줄 때
- 에이전트가 어느 쪽으로 가기 전에 예/아니요로 답할 때
- 릴리스 이름처럼 나만 아는 것을 직접 적어 줄 때

## 왜 쓰나

- **답이 바로 돌아갑니다.** 에이전트는 `answer: postgres`를 받고 하던 일을 이어 갑니다.
- **화면이 없어도 멈추지 않습니다.** `pi -p`나 백그라운드 작업에서는 스스로 정하고 무엇을 가정했는지 밝히라고 알려 줍니다.
- **터미널과 RPC 모드에서 모두 동작합니다.** Pi의 기본 질문 창을 쓰기 때문입니다.
- **전부 읽어 볼 수 있습니다.** 짧은 파일 하나, [`index.ts`](https://github.com/elfenomenokim/pi-ask-tool/blob/main/index.ts)입니다.

질문 여러 개를 한 번에 받거나, 여러 개를 고르거나, 선택지마다 설명이 필요하면 [다른 확장이 더 맞습니다](https://github.com/elfenomenokim/pi-ask-tool/blob/main/docs/ko/reference.md#다른-질문-도구).

## 설치

[Pi](https://pi.dev)와 Node.js 22.18 이상이 필요합니다.

```sh
pi install npm:pi-ask-tool
```

## 처음 쓰기

1. 아무 폴더에서 `pi`를 실행합니다. 처음이라면 `/login`으로 모델을 연결합니다.
2. 이렇게 입력합니다. `ask 도구로 계속할지 나에게 예/아니오로 물어봐.`
3. 메시지 아래에 목록이 뜹니다. 화살표 키로 고르고 Enter를 누릅니다.
4. 도구 줄에 `answer: ...`가 보이고, 에이전트가 그 답대로 이어 갑니다.

언제 `ask`를 부를지는 모델이 정합니다. 맡은 일만으로 정할 수 없을 때만 쓰라고 알려 주므로, 대부분의 작업에서는 창이 뜨지 않습니다. 꼭 묻게 하려면 "정하기 전에 나에게 물어봐"라고 하세요.

## 알아 둘 것

- 질문하는 도구일 뿐, 실행 허가를 막는 장치가 아닙니다. 에이전트는 이 도구를 부르지 않고도 명령을 실행할 수 있습니다.
- 창은 답할 때까지 기다립니다. 시간 제한도, 기본값도 없습니다.
- 예/아니요 질문에서 Escape를 누르면 **아니요**가 됩니다. 목록이나 입력 창에서는 `cancelled`가 돌아갑니다.
- 지우려면 `pi remove npm:pi-ask-tool`.

[변경 기록](https://github.com/elfenomenokim/pi-ask-tool/blob/main/CHANGELOG.md) · [기여하기](https://github.com/elfenomenokim/pi-ask-tool/blob/main/CONTRIBUTING.md) · [보안](https://github.com/elfenomenokim/pi-ask-tool/blob/main/SECURITY.md) · [문제 알리기](https://github.com/elfenomenokim/pi-ask-tool/issues/new/choose)

---

에이전트가 엉뚱하게 짐작하는 일이 줄었다면 [별](https://github.com/elfenomenokim/pi-ask-tool) 하나가 다른 Pi 사용자가 찾는 데 도움이 됩니다.

[MIT 라이선스](https://github.com/elfenomenokim/pi-ask-tool/blob/main/LICENSE)
