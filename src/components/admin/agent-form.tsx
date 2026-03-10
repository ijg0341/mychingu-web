"use client";

import { Button } from "@/components/ui/button";
import { Agent } from "@/lib/types";
import { createAgent, updateAgent } from "@/app/admin/actions";
import { useState } from "react";
import Image from "next/image";

export default function AgentForm({ agent }: { agent?: Agent }) {
  const [removeImage, setRemoveImage] = useState(false);
  const isEdit = !!agent;

  const handleSubmit = async (formData: FormData) => {
    if (removeImage) {
      formData.set("remove_image", "true");
    }
    if (isEdit) {
      await updateAgent(agent.id, formData);
    } else {
      await createAgent(formData);
    }
  };

  return (
    <form action={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {/* 이름 */}
        <div>
          <label className="mb-1 block text-sm font-medium">이름 *</label>
          <input
            name="name"
            defaultValue={agent?.name}
            placeholder="부동산 좀 아는 친구"
            className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            required
          />
        </div>

        {/* 이모지 */}
        <div>
          <label className="mb-1 block text-sm font-medium">이모지</label>
          <input
            name="emoji"
            defaultValue={agent?.emoji || "🤖"}
            className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* 한줄 설명 */}
      <div>
        <label className="mb-1 block text-sm font-medium">한줄 설명 *</label>
        <input
          name="description"
          defaultValue={agent?.description}
          placeholder="매매, 전세, 청약, 재개발... 부동산 고민이 있을 때 편하게 물어보세요."
          className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          required
        />
      </div>

      {/* 상세 설명 */}
      <div>
        <label className="mb-1 block text-sm font-medium">상세 설명</label>
        <textarea
          name="detail"
          defaultValue={agent?.detail || ""}
          rows={5}
          placeholder="이 에이전트가 어떤 일을 하는지 자세히 설명해주세요."
          className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* 태그 */}
      <div>
        <label className="mb-1 block text-sm font-medium">
          태그 (쉼표로 구분)
        </label>
        <input
          name="tags"
          defaultValue={agent?.tags.join(", ")}
          placeholder="매매, 전세, 청약, 재개발"
          className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* 외부 링크 */}
      <div>
        <label className="mb-1 block text-sm font-medium">
          외부 서비스 링크
        </label>
        <input
          name="link"
          type="url"
          defaultValue={agent?.link || ""}
          placeholder="https://..."
          className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* 이미지 */}
      <div>
        <label className="mb-1 block text-sm font-medium">
          대표 이미지
        </label>
        {agent?.image_url && !removeImage && (
          <div className="mb-2">
            <Image
              src={agent.image_url}
              alt="현재 이미지"
              width={200}
              height={112}
              className="rounded-md border"
            />
            <button
              type="button"
              onClick={() => setRemoveImage(true)}
              className="mt-1 text-xs text-destructive hover:underline"
            >
              이미지 삭제
            </button>
          </div>
        )}
        <input
          name="image"
          type="file"
          accept="image/*"
          className="w-full text-sm"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* 상태 */}
        <div>
          <label className="mb-1 block text-sm font-medium">상태</label>
          <select
            name="status"
            defaultValue={agent?.status || "coming-soon"}
            className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="live">사용 가능</option>
            <option value="coming-soon">준비 중</option>
            <option value="hidden">비공개</option>
          </select>
        </div>

        {/* 순서 */}
        <div>
          <label className="mb-1 block text-sm font-medium">정렬 순서</label>
          <input
            name="sort_order"
            type="number"
            defaultValue={agent?.sort_order || 0}
            className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit">{isEdit ? "수정 완료" : "등록하기"}</Button>
        <a href="/admin">
          <Button variant="outline">취소</Button>
        </a>
      </div>
    </form>
  );
}
