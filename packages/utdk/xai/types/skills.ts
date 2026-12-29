import type { DeletedSkill, Skill, SkillList } from "./schemas.js";

export type SkillsOperations = {
  list: (input: {
    /** The maximum number of objects to be returned in a single response. */
    limit?: number;
    /** Identifier for the last item from the previous pagination request. */
    after?: string;
    /** Sort order. Use `asc` for ascending and `desc` for descending order. */
    order?: string;
  }) => Promise<SkillList>;

  create: (input: {
    /** Skill zip file or one file from a directory upload. Clients may send this field once with a zip file, or repeatedly with directory files. */
    files: (string)[];
  }) => Promise<Skill>;

  get: (input: {
    /** The skill ID. */
    skill_id: string;
  }) => Promise<Skill>;

  delete: (input: {
    /** The skill ID. */
    skill_id: string;
  }) => Promise<DeletedSkill>;

  listContent: (input: {
    /** The skill ID. */
    skill_id: string;
  }) => Promise<string>;
};
