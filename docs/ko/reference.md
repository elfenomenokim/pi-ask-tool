# pi-ask-tool 참고 문서

[README로 돌아가기](https://github.com/elfenomenokim/pi-ask-tool/blob/main/README.ko.md) · [English](https://github.com/elfenomenokim/pi-ask-tool/blob/main/docs/reference.md)

## `ask`의 매개변수

모델이 채우는 값이라 직접 입력하지 않습니다.

| 매개변수 | 형식 | 용도 |
|---|---|---|
| `question` | 문자열, 필수 | 화면에 보이는 질문 |
| `options` | 문자열 2~6개, 선택 | 고를 선택지 |
| `kind` | `select`, `confirm`, `input`, 선택 | 열 창의 종류. 없으면 선택지가 있을 때 목록, 없을 때 입력 창 |

선택지 없이 `select`를 부르면 입력 창이 열립니다. `confirm`은 `options`를 무시합니다. 선택지가 하나이거나 일곱 개 이상이면 창을 열기 전에 거절하고, 모델이 그 오류를 봅니다.

## 에이전트가 받는 값

| 일어난 일 | 글 |
|---|---|
| 고르거나 입력함 | `answer: <값>` |
| 예/아니요로 답함 | `answer: true` 또는 `answer: false` |
| 예/아니요 창에서 Escape | `answer: false` (Pi는 "아니요"와 구분해 알려 주지 않습니다) |
| 목록이나 입력 창에서 Escape | `cancelled` |
| 창이 열린 동안 작업이 중단됨 | `cancelled` |
| 화면이 없음 (`ctx.hasUI`가 false) | `no one to ask; proceed with your best judgment and say which assumption you made` |

한 번에 `ask`를 여러 번 부르면 창이 하나씩 차례로 열립니다.

## npm 없이 설치

```sh
git clone https://github.com/elfenomenokim/pi-ask-tool
mkdir -p ~/.pi/agent/extensions/ask-tool
cp pi-ask-tool/index.ts ~/.pi/agent/extensions/ask-tool/index.ts
```

복사한 파일에는 Pi가 `typebox`를 제공합니다. 복사본과 npm 패키지를 함께 두지 마세요. 둘 다 `ask`를 등록합니다.

## Pi 없이 확인하기

모델 없이, 정해 둔 답으로 호출마다 무엇이 돌아오는지 봅니다.

```console
$ git clone https://github.com/elfenomenokim/pi-ask-tool && cd pi-ask-tool && npm install
$ node docs/demo/ask.mjs
answer: codex
answer: false
answer: pi-ask-tool 0.1.0
no one to ask; proceed with your best judgment and say which assumption you made
cancelled
```

## 다른 질문 도구

2026-12-26에 확인했습니다.

| | 주는 것 | 이럴 때 고르세요 |
|---|---|---|
| 이 확장 | 질문 하나, Pi 기본 창, 짧은 파일 하나 | 가장 작은 도구가 필요하거나 RPC로 Pi를 쓸 때 |
| [pi-ask-user](https://www.npmjs.com/package/pi-ask-user) | 검색, 여러 개 선택, 자유 답변, 시간 제한, 더 자주 묻게 하는 skill | 창 기능이 많고 확실히 묻게 하고 싶을 때 |
| [rpiv-ask-user-question](https://www.npmjs.com/package/@juicesharp/rpiv-ask-user-question) | 설명과 메모가 붙은 질문을 한 번에 4개까지 | 결정할 일이 묶음으로 올 때 |
| Pi에 든 `question.ts`, `questionnaire.ts` 예제 | Pi에 포함, 화면을 직접 그림 | 고쳐 쓸 출발점이 필요할 때. 직접 그린 화면은 RPC에서는 보이지 않음 |

## 한계

- Pi 안에서만 동작합니다.
- 선택지는 2~6개입니다.
- 시간 제한과 기본 답이 없습니다.
- 2026-12-26에 macOS, Pi 1.12.0, Node.js 22.24.0에서 터미널과 RPC로 확인했습니다. 모델은 정해진 대로 답하는 가짜 모델을 썼습니다. 실제 모델이 평범한 말에 이 도구를 부르는지는 확인하지 않았습니다.
