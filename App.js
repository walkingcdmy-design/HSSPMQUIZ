import React, { useState } from 'react';

const questions = [
  { text: "我喜欢一个人安静复习", type: "solo" },
  { text: "我喜欢和朋友一起讨论学习", type: "group" },
  { text: "我更喜欢用短影片学习", type: "video" },
  { text: "我喜欢用笔记复习", type: "notes" },
  { text: "考前我需要冲刺班来集中复习", type: "intensive" },
  { text: "我喜欢老师带我做题目", type: "review" },
  { text: "我习惯每天固定时间学习", type: "solo" },
  { text: "我喜欢在群组里问问题", type: "group" },
  { text: "我会用自己的方式做简短总结", type: "notes" },
  { text: "我需要有人提醒我学习", type: "review" }
];

function App() {
  const [answers, setAnswers] = useState([]);
  const [step, setStep] = useState(0);

  const handleAnswer = (choice) => {
    setAnswers([...answers, { ...questions[step], choice }]);
    setStep(step + 1);
  };

  const getResult = () => {
    let scores = { solo: 0, group: 0, video: 0, notes: 0, intensive: 0, review: 0 };
    answers.forEach(a => {
      if (a.choice === "yes") scores[a.type]++;
    });
    let best = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    let suggestion = {
      solo: "你适合自己安静学习 → 推荐看短影片 & 用笔记复习。",
      group: "你适合小组讨论 → 推荐复习班 & 群组讨论。",
      video: "你适合看影片 → 推荐短影片复习课程。",
      notes: "你适合做笔记 → 推荐老师独家笔记。",
      intensive: "你需要冲刺模式 → 推荐考前两周冲刺班。",
      review: "你需要有人带领 → 推荐每周复习班 & 群组。"
    };
    return suggestion[best];
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>SPM 学习风格测验</h1>
      {step < questions.length ? (
        <div>
          <p>{questions[step].text}</p>
          <button onClick={() => handleAnswer("yes")}>✔ 同意</button>
          <button onClick={() => handleAnswer("no")}>✖ 不同意</button>
        </div>
      ) : (
        <div>
          <h2>测验完成！</h2>
          <p>{getResult()}</p>
          <button onClick={() => window.location.reload()}>重新测一次</button>
        </div>
      )}
    </div>
  );
}

export default App;