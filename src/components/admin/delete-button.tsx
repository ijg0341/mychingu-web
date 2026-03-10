"use client";

import { Button } from "@/components/ui/button";
import { deleteAgent } from "@/app/admin/actions";

export default function DeleteButton({
  agentId,
  agentName,
}: {
  agentId: string;
  agentName: string;
}) {
  const handleDelete = async () => {
    if (!confirm(`"${agentName}" 에이전트를 삭제하시겠습니까?`)) return;
    await deleteAgent(agentId);
  };

  return (
    <Button variant="destructive" size="sm" onClick={handleDelete}>
      삭제
    </Button>
  );
}
