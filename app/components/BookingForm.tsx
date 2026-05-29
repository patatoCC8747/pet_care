"use client";

import type { FormEvent } from "react";
import { useState } from "react";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="card booking-form" onSubmit={handleSubmit}>
      <label>
        主人姓名
        <input name="name" placeholder="请输入姓名" type="text" />
      </label>
      <label>
        联系电话
        <input name="phone" placeholder="请输入手机号" type="tel" />
      </label>
      <label>
        宠物类型
        <select name="pet">
          <option>小型犬</option>
          <option>中大型犬</option>
          <option>猫咪</option>
          <option>其他宠物</option>
        </select>
      </label>
      <label>
        预约项目
        <select name="service">
          <option>舒缓净洗</option>
          <option>精修美容</option>
          <option>皮毛护理</option>
          <option>到店评估</option>
        </select>
      </label>
      <label className="full">
        备注
        <textarea
          name="note"
          placeholder="例如：怕吹风、皮肤敏感、毛结较多、希望修剪的造型"
        />
      </label>
      <div className="form-actions">
        <small>
          {submitted
            ? "已收到演示预约，真实提交可接入你的预约系统或客服微信。"
            : "表单为静态演示，可接入你的预约系统或客服微信。"}
        </small>
        <button className="btn" type="submit">
          提交预约
        </button>
      </div>
    </form>
  );
}
