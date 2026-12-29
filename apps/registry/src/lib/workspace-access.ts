/** Members, groups, and permission grants. These routes exist only on the hosted gateway. */
import type { RegistryClient } from "@utdk/remote";

export type Member = { userId: string; role: string; email?: string; name?: string };
export type Group = { groupId: string; name: string; description?: string };
export type GroupProfile = { id: string; name: string; target: { id: string } };
export type Permission = { id: string; callerId: string; provider: string; operation: string };

const seg = encodeURIComponent;

export function createWorkspaceAccess(client: RegistryClient) {
  const get = <T>(path: string) => client.request<T>(path);
  const send = (method: "POST" | "PATCH" | "DELETE", path: string, body?: unknown) =>
    client.request(path, { method, ...(body === undefined ? {} : { body }) });
  return {
    members: async () => (await get<{ members: Member[] }>("/members")).members,
    removeMember: (id: string) => send("DELETE", `/members/${seg(id)}`),
    groups: async () => (await get<{ groups: Group[] }>("/groups")).groups,
    createGroup: (name: string) => send("POST", "/groups", { name }),
    renameGroup: (id: string, name: string) => send("PATCH", `/groups/${seg(id)}`, { name }),
    deleteGroup: (id: string) => send("DELETE", `/groups/${seg(id)}`),
    groupUsers: async (id: string) =>
      (await get<{ userIds: string[] }>(`/groups/${seg(id)}/users`)).userIds,
    addGroupUser: (id: string, userId: string) =>
      send("POST", `/groups/${seg(id)}/users`, { userId }),
    removeGroupUser: (id: string, userId: string) =>
      send("DELETE", `/groups/${seg(id)}/users`, { userId }),
    groupProfiles: async (id: string) =>
      (await get<{ profiles: GroupProfile[] }>(`/groups/${seg(id)}/profiles`)).profiles,
    attachProfile: (id: string, profile: string) =>
      send("POST", `/groups/${seg(id)}/profiles`, { profile }),
    detachProfile: (id: string, profile: string) =>
      send("DELETE", `/groups/${seg(id)}/profiles`, { profile }),
    permissions: async () => (await get<{ permissions: Permission[] }>("/permissions")).permissions,
    revokePermission: (id: string) => send("DELETE", `/permissions/${seg(id)}`),
  };
}

export type WorkspaceAccess = ReturnType<typeof createWorkspaceAccess>;
