import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "get_archived": {
    "accessPath": [
      "getArchived"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/projects/archived",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "Get Archived"
  },
  "get_archived_sections_by_order_key": {
    "accessPath": [
      "getArchivedSectionsByOrderKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sections/archived",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project_id",
      "last_seen_id",
      "cursor",
      "limit"
    ],
    "description": "Get Archived Sections By Order Key"
  },
  "search_projects": {
    "accessPath": [
      "searchProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/projects/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "cursor",
      "limit"
    ],
    "description": "Search Projects"
  },
  "search_sections": {
    "accessPath": [
      "searchSections"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sections/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "project_id",
      "workspace_id",
      "cursor",
      "limit"
    ],
    "description": "Search Sections"
  },
  "search_labels": {
    "accessPath": [
      "searchLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/labels/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "cursor",
      "limit"
    ],
    "description": "Search Labels"
  },
  "get_projects": {
    "accessPath": [
      "getProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "folder_id",
      "workspace_id",
      "cursor",
      "limit"
    ],
    "description": "Get Projects"
  },
  "create_project": {
    "accessPath": [
      "createProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "parent_id",
      "color",
      "icon",
      "is_favorite",
      "view_style",
      "workspace_id",
      "order_key",
      "default_order_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Project"
  },
  "get_sections": {
    "accessPath": [
      "getSections"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sections",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project_id",
      "workspace_id",
      "cursor",
      "limit",
      "public_key"
    ],
    "description": "Get Sections"
  },
  "create_section": {
    "accessPath": [
      "createSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "project_id",
      "order_key",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sections",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Section"
  },
  "get_labels": {
    "accessPath": [
      "getLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "Get Labels"
  },
  "create_label": {
    "accessPath": [
      "createLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color",
      "is_favorite",
      "order_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Label"
  },
  "remove_comment_reaction": {
    "accessPath": [
      "removeCommentReaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reaction"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/comments/{comment_id}/reactions/remove",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove Comment Reaction"
  },
  "shared_labels_remove": {
    "accessPath": [
      "sharedLabelsRemove"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/labels/shared/remove",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Shared Labels Remove"
  },
  "shared_labels_rename": {
    "accessPath": [
      "sharedLabelsRename"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "new_name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/labels/shared/rename",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Shared Labels Rename"
  },
  "tasks_completed_by_completion_date": {
    "accessPath": [
      "tasksCompletedByCompletionDate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tasks/completed/by_completion_date",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until",
      "workspace_id",
      "project_id",
      "section_id",
      "parent_id",
      "filter_query",
      "filter_lang",
      "cursor",
      "limit",
      "public_key"
    ],
    "description": "Tasks Completed By Completion Date"
  },
  "tasks_completed_by_due_date": {
    "accessPath": [
      "tasksCompletedByDueDate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tasks/completed/by_due_date",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until",
      "workspace_id",
      "project_id",
      "section_id",
      "parent_id",
      "filter_query",
      "filter_lang",
      "cursor",
      "limit"
    ],
    "description": "Tasks Completed By Due Date"
  },
  "get_productivity_stats": {
    "accessPath": [
      "getProductivityStats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tasks/completed/stats",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Productivity Stats"
  },
  "unarchive_project": {
    "accessPath": [
      "unarchiveProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects/{project_id}/unarchive",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unarchive Project"
  },
  "unarchive_section": {
    "accessPath": [
      "unarchiveSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sections/{section_id}/unarchive",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unarchive Section"
  },
  "archive_project": {
    "accessPath": [
      "archiveProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects/{project_id}/archive",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Archive Project"
  },
  "archive_section": {
    "accessPath": [
      "archiveSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sections/{section_id}/archive",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Archive Section"
  },
  "create_project_from_template": {
    "accessPath": [
      "createProjectFromTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "template_id",
      "name",
      "locale",
      "workspace_id",
      "folder_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects/from_template",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Project From Template"
  },
  "permissions": {
    "accessPath": [
      "permissions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/projects/permissions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Permissions"
  },
  "create_project_from_csv": {
    "accessPath": [
      "createProjectFromCsv"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "workspace_id",
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects/import",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [
      "name",
      "workspace_id"
    ],
    "queryParameterKeys": [
      "name",
      "workspace_id"
    ],
    "argumentNames": {
      "query:name": "queryName",
      "query:workspace_id": "queryWorkspaceId"
    },
    "description": "Create Project From Csv",
    "parameterDescriptions": {
      "name": "Send in the query string for raw uploads, or the form for multipart uploads. Required for raw uploads.",
      "workspace_id": "Send in the query string for raw uploads, or the form for multipart uploads."
    }
  },
  "import_project_template": {
    "accessPath": [
      "importProjectTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "template_id",
      "locale"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects/{project_id}/import_template",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Import Project Template"
  },
  "get_project_collaborators": {
    "accessPath": [
      "getProjectCollaborators"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/projects/{project_id}/collaborators",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "public_key"
    ],
    "description": "Get Project Collaborators"
  },
  "add_comment_reaction": {
    "accessPath": [
      "addCommentReaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reaction"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/comments/{comment_id}/reactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Comment Reaction"
  },
  "import_project_csv": {
    "accessPath": [
      "importProjectCsv"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects/{project_id}/import",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Import Project Csv"
  },
  "join": {
    "accessPath": [
      "join"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects/{project_id}/join",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Join"
  },
  "shared_labels": {
    "accessPath": [
      "sharedLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/labels/shared",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "omit_personal",
      "cursor",
      "limit"
    ],
    "description": "Shared Labels"
  },
  "get_tasks_by_filter": {
    "accessPath": [
      "getTasksByFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tasks/filter",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "lang",
      "project_id",
      "section_id",
      "parent_id",
      "cursor",
      "limit"
    ],
    "description": "Get Tasks By Filter"
  },
  "quick_add": {
    "accessPath": [
      "quickAdd"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "text",
      "note",
      "reminder",
      "auto_reminder",
      "meta"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/quick",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Quick Add"
  },
  "reopen_task": {
    "accessPath": [
      "reopenTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/{task_id}/reopen",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reopen Task"
  },
  "close_task": {
    "accessPath": [
      "closeTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/{task_id}/close",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Close Task"
  },
  "move_task": {
    "accessPath": [
      "moveTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "project_id",
      "section_id",
      "parent_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/{task_id}/move",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Move Task"
  },
  "get_project": {
    "accessPath": [
      "getProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/projects/{project_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Project"
  },
  "update_project": {
    "accessPath": [
      "updateProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "color",
      "icon",
      "is_favorite",
      "view_style",
      "order_key",
      "default_order_key",
      "is_collapsed",
      "folder_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/projects/{project_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Project"
  },
  "delete_project": {
    "accessPath": [
      "deleteProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/projects/{project_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Project"
  },
  "get_section": {
    "accessPath": [
      "getSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/sections/{section_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "public_key"
    ],
    "description": "Get Section"
  },
  "update_section": {
    "accessPath": [
      "updateSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "order_key",
      "is_collapsed",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/sections/{section_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Section"
  },
  "delete_section": {
    "accessPath": [
      "deleteSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/sections/{section_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Section"
  },
  "get_label": {
    "accessPath": [
      "getLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/labels/{label_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "label_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Label"
  },
  "update_label": {
    "accessPath": [
      "updateLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color",
      "is_favorite",
      "order_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/labels/{label_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "label_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Label"
  },
  "delete_label": {
    "accessPath": [
      "deleteLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/labels/{label_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "label_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Label"
  },
  "id_mappings": {
    "accessPath": [
      "idMappings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/id_mappings/{obj_name}/{obj_ids}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "obj_name",
      "obj_ids"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Id Mappings"
  },
  "get_activity_logs": {
    "accessPath": [
      "getActivityLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/activities",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "object_type",
      "object_id",
      "parent_project_id",
      "parent_item_id",
      "include_parent_object",
      "include_child_objects",
      "initiator_id",
      "initiator_id_null",
      "event_type",
      "ensure_last_state",
      "object_event_types",
      "workspace_id",
      "annotate_notes",
      "annotate_parents",
      "cursor",
      "limit",
      "date_from",
      "date_to"
    ],
    "description": "Get Activity Logs"
  },
  "get_reminder": {
    "accessPath": [
      "getReminder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/reminders/{reminder_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "reminder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Reminder"
  },
  "update_reminder": {
    "accessPath": [
      "updateReminder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "minute_offset",
      "due",
      "service",
      "is_urgent",
      "notify_uid"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/reminders/{reminder_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "reminder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Reminder"
  },
  "delete_reminder": {
    "accessPath": [
      "deleteReminder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/reminders/{reminder_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "reminder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Reminder"
  },
  "get_reminders": {
    "accessPath": [
      "getReminders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/reminders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "task_id",
      "cursor",
      "limit"
    ],
    "description": "Get Reminders"
  },
  "create_reminder": {
    "accessPath": [
      "createReminder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "task_id",
      "reminder_type",
      "minute_offset",
      "due",
      "service",
      "is_urgent",
      "notify_uid"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/reminders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Reminder"
  },
  "get_comment": {
    "accessPath": [
      "getComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Comment"
  },
  "update_comment": {
    "accessPath": [
      "updateComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Comment"
  },
  "delete_comment": {
    "accessPath": [
      "deleteComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Comment"
  },
  "get_comments": {
    "accessPath": [
      "getComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project_id",
      "task_id",
      "cursor",
      "limit",
      "public_key"
    ],
    "description": "Get Comments"
  },
  "create_comment": {
    "accessPath": [
      "createComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "project_id",
      "task_id",
      "attachment",
      "uids_to_notify"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Comment"
  },
  "delete_filter": {
    "accessPath": [
      "deleteFilter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/filters/{filter_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "filter_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Filter"
  },
  "upload_file": {
    "accessPath": [
      "uploadFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file_name",
      "project_id",
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/uploads",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload File"
  },
  "delete_upload": {
    "accessPath": [
      "deleteUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/uploads",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "file_url"
    ],
    "description": "Delete Upload"
  },
  "get_task": {
    "accessPath": [
      "getTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "public_key"
    ],
    "description": "Get Task"
  },
  "update_task": {
    "accessPath": [
      "updateTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "description",
      "labels",
      "priority",
      "due_string",
      "due_date",
      "due_datetime",
      "due_lang",
      "assignee_id",
      "duration",
      "duration_unit",
      "deadline_date",
      "child_order",
      "is_collapsed",
      "day_order"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Task"
  },
  "delete_task": {
    "accessPath": [
      "deleteTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v1/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Task"
  },
  "get_tasks": {
    "accessPath": [
      "getTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project_id",
      "section_id",
      "parent_id",
      "label",
      "ids",
      "cursor",
      "limit"
    ],
    "description": "Get Tasks"
  },
  "create_task": {
    "accessPath": [
      "createTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "description",
      "project_id",
      "section_id",
      "parent_id",
      "order",
      "labels",
      "priority",
      "assignee_id",
      "due_string",
      "due_date",
      "due_datetime",
      "due_lang",
      "duration",
      "duration_unit",
      "deadline_date"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v1/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Task"
  },
  "user_info": {
    "accessPath": [
      "userInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/user",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "User Info"
  }
} satisfies ToolRuntimeMetadataMap;
