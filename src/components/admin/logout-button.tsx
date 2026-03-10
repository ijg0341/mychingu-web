"use client";

import { Button } from "@/components/ui/button";
import { logout } from "@/app/admin/actions";

export default function LogoutButton() {
  return (
    <Button variant="ghost" size="sm" onClick={() => logout()}>
      로그아웃
    </Button>
  );
}
