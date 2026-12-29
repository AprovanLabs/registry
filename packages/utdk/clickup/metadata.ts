import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "CreateTaskAttachment": {
    "accessPath": [
      "createTaskAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "attachment"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/attachment",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Create Task Attachment",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by its custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "GetAuthorizedUser": {
    "accessPath": [
      "getAuthorizedUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/user",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Authorized User"
  },
  "GetAuthorizedTeams": {
    "accessPath": [
      "getAuthorizedTeams"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Authorized Workspaces"
  },
  "CreateChecklist": {
    "accessPath": [
      "createChecklist"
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
    "routeTemplate": "/api/v2/task/{task_id}/checklist",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Create Checklist",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "EditChecklist": {
    "accessPath": [
      "editChecklist"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "position"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/checklist/{checklist_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checklist_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit Checklist",
    "parameterDescriptions": {
      "checklist_id": "b8a8-48d8-a0c6-b4200788a683 (uuid)"
    }
  },
  "DeleteChecklist": {
    "accessPath": [
      "deleteChecklist"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/checklist/{checklist_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checklist_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Checklist",
    "parameterDescriptions": {
      "checklist_id": "b8a8-48d8-a0c6-b4200788a683 (uuid)"
    }
  },
  "CreateChecklistItem": {
    "accessPath": [
      "createChecklistItem"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "assignee"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/checklist/{checklist_id}/checklist_item",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checklist_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Checklist Item",
    "parameterDescriptions": {
      "checklist_id": "b8a8-48d8-a0c6-b4200788a683 (uuid)"
    }
  },
  "EditChecklistItem": {
    "accessPath": [
      "editChecklistItem"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "assignee",
      "resolved",
      "parent"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/checklist/{checklist_id}/checklist_item/{checklist_item_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checklist_id",
      "checklist_item_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit Checklist Item",
    "parameterDescriptions": {
      "checklist_id": "b8a8-48d8-a0c6-b4200788a683 (uuid)",
      "checklist_item_id": "e491-47f5-9fd8-d1dc4cedcc6f (uuid)"
    }
  },
  "DeleteChecklistItem": {
    "accessPath": [
      "deleteChecklistItem"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/checklist/{checklist_id}/checklist_item/{checklist_item_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checklist_id",
      "checklist_item_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Checklist Item",
    "parameterDescriptions": {
      "checklist_id": "b8a8-48d8-a0c6-b4200788a683 (uuid)",
      "checklist_item_id": "e491-47f5-9fd8-d1dc4cedcc6f (uuid)"
    }
  },
  "GetTaskComments": {
    "accessPath": [
      "getTaskComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/task/{task_id}/comment",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id",
      "start",
      "start_id"
    ],
    "description": "Get Task Comments",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`.",
      "start": "The Unix timestamp (in milliseconds) of the reference comment. Required for pagination. Must be used in combination with `start_id`.\n\\\n Value should be the `date` of the last comment from the previous response.",
      "start_id": "The unique ID of the reference comment. Required for pagination. Must be used in combination with `start`. \n\\\n Value should be the `id` of the last comment from the previous response."
    }
  },
  "CreateTaskComment": {
    "accessPath": [
      "createTaskComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "comment_text",
      "comment_markdown",
      "assignee",
      "group_assignee",
      "notify_all"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/comment",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Create Task Comment",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "GetChatViewComments": {
    "accessPath": [
      "getChatViewComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/view/{view_id}/comment",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "start_id"
    ],
    "description": "Get Chat View Comments",
    "parameterDescriptions": {
      "view_id": "105 (string)",
      "start": "Enter the `date` of a Chat view comment using Unix time in milliseconds.",
      "start_id": "Enter the Comment `id` of a Chat view comment."
    }
  },
  "CreateChatViewComment": {
    "accessPath": [
      "createChatViewComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "comment_text",
      "notify_all"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/view/{view_id}/comment",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Chat View Comment",
    "parameterDescriptions": {
      "view_id": "105 (string)"
    }
  },
  "GetListComments": {
    "accessPath": [
      "getListComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/list/{list_id}/comment",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "start_id"
    ],
    "description": "Get List Comments",
    "parameterDescriptions": {
      "start": "Enter the `date` of a List info comment using Unix time in milliseconds.",
      "start_id": "Enter the Comment `id` of a List info comment."
    }
  },
  "CreateListComment": {
    "accessPath": [
      "createListComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "comment_text",
      "assignee",
      "notify_all"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/list/{list_id}/comment",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create List Comment"
  },
  "UpdateComment": {
    "accessPath": [
      "updateComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "comment_text",
      "assignee",
      "group_assignee",
      "resolved"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/comment/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Comment"
  },
  "DeleteComment": {
    "accessPath": [
      "deleteComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/comment/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Comment"
  },
  "GetThreadedComments": {
    "accessPath": [
      "getThreadedComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/comment/{comment_id}/reply",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Threaded Comments"
  },
  "CreateThreadedComment": {
    "accessPath": [
      "createThreadedComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "comment_text",
      "comment_markdown",
      "assignee",
      "group_assignee",
      "notify_all"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/comment/{comment_id}/reply",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Threaded Comment"
  },
  "GetAccessibleCustomFields": {
    "accessPath": [
      "getAccessibleCustomFields"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/list/{list_id}/field",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_applied_objects"
    ],
    "description": "Get List Custom Fields",
    "parameterDescriptions": {
      "include_applied_objects": "When `true`, includes `applied_objects` on task-type-scoped Custom Fields in the response."
    }
  },
  "getFolderAvailableFields": {
    "accessPath": [
      "getFolderAvailableFields"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/folder/{folder_id}/field",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_applied_objects"
    ],
    "description": "Get Folder Custom Fields",
    "parameterDescriptions": {
      "include_applied_objects": "When `true`, includes `applied_objects` on task-type-scoped Custom Fields in the response."
    }
  },
  "getSpaceAvailableFields": {
    "accessPath": [
      "getSpaceAvailableFields"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/space/{space_id}/field",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_applied_objects"
    ],
    "description": "Get Space Custom Fields",
    "parameterDescriptions": {
      "include_applied_objects": "When `true`, includes `applied_objects` on task-type-scoped Custom Fields in the response."
    }
  },
  "getTeamAvailableFields": {
    "accessPath": [
      "getTeamAvailableFields"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/field",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_applied_objects"
    ],
    "description": "Get Workspace Custom Fields",
    "parameterDescriptions": {
      "team_id": "Workspace ID",
      "include_applied_objects": "When `true`, includes `applied_objects` on task-type-scoped Custom Fields in the response."
    }
  },
  "SetCustomFieldValue": {
    "accessPath": [
      "setCustomFieldValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/field/{field_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "field_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Set Custom Field Value",
    "parameterDescriptions": {
      "task_id": "Enter the task ID of the task you want to update.",
      "field_id": "Enter the universal unique identifier (UUID) of the Custom Field you want to set.",
      "custom_task_ids": "If you want to reference a task by its Custom Task ID, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "RemoveCustomFieldValue": {
    "accessPath": [
      "removeCustomFieldValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/task/{task_id}/field/{field_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "field_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Remove Custom Field Value",
    "parameterDescriptions": {
      "field_id": "b8a8-48d8-a0c6-b4200788a683 (uuid)",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "AddDependency": {
    "accessPath": [
      "addDependency"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "depends_on",
      "dependency_of"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/dependency",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Add Dependency",
    "parameterDescriptions": {
      "task_id": "This is the task which is waiting on or blocking another task.",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n\\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "DeleteDependency": {
    "accessPath": [
      "deleteDependency"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/task/{task_id}/dependency",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "depends_on",
      "dependency_of",
      "custom_task_ids",
      "team_id"
    ],
    "description": "Delete Dependency",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "AddTaskLink": {
    "accessPath": [
      "addTaskLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/link/{links_to}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "links_to"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Add Task Link",
    "parameterDescriptions": {
      "task_id": "The task to initiate the link from.",
      "links_to": "The task to link to.",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "DeleteTaskLink": {
    "accessPath": [
      "deleteTaskLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/task/{task_id}/link/{links_to}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "links_to"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Delete Task Link",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "GetFolders": {
    "accessPath": [
      "getFolders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/space/{space_id}/folder",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "Get Folders"
  },
  "CreateFolder": {
    "accessPath": [
      "createFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "parent_folder_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/space/{space_id}/folder",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Folder"
  },
  "GetFolder": {
    "accessPath": [
      "getFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/folder/{folder_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_subfolders"
    ],
    "description": "Get Folder",
    "parameterDescriptions": {
      "include_subfolders": "Set to `true` to include the nested subfolder tree in the response as a `folders` array of complete Folder objects. Subfolder support must be enabled for the Workspace.\n"
    }
  },
  "UpdateFolder": {
    "accessPath": [
      "updateFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/folder/{folder_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Folder"
  },
  "DeleteFolder": {
    "accessPath": [
      "deleteFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/folder/{folder_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Folder"
  },
  "MoveFolder": {
    "accessPath": [
      "moveFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parent_folder_id",
      "space_id",
      "position",
      "custom_type_map"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/folder/{folder_id}/position",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Move Folder"
  },
  "GetGoals": {
    "accessPath": [
      "getGoals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/goal",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_completed"
    ],
    "description": "Get Goals",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "CreateGoal": {
    "accessPath": [
      "createGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "due_date",
      "description",
      "multiple_owners",
      "owners",
      "color"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/goal",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Goal",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetGoal": {
    "accessPath": [
      "getGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/goal/{goal_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Goal",
    "parameterDescriptions": {
      "goal_id": "900e-462d-a849-4a216b06d930 (uuid)"
    }
  },
  "UpdateGoal": {
    "accessPath": [
      "updateGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "due_date",
      "description",
      "rem_owners",
      "add_owners",
      "color"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/goal/{goal_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Goal",
    "parameterDescriptions": {
      "goal_id": "900e-462d-a849-4a216b06d930 (uuid)"
    }
  },
  "DeleteGoal": {
    "accessPath": [
      "deleteGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "DELETE",
    "routeTemplate": "/api/v2/goal/{goal_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Goal",
    "parameterDescriptions": {
      "goal_id": "900e-462d-a849-4a216b06d930 (uuid)"
    }
  },
  "CreateKeyResult": {
    "accessPath": [
      "createKeyResult"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "owners",
      "type",
      "steps_start",
      "steps_end",
      "unit",
      "task_ids",
      "list_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/goal/{goal_id}/key_result",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Key Result",
    "parameterDescriptions": {
      "goal_id": "900e-462d-a849-4a216b06d930 (uuid)"
    }
  },
  "EditKeyResult": {
    "accessPath": [
      "editKeyResult"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "steps_current",
      "note"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/key_result/{key_result_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key_result_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit Key Result",
    "parameterDescriptions": {
      "key_result_id": "8480-49bc-8c57-e569747efe93 (uuid)"
    }
  },
  "DeleteKeyResult": {
    "accessPath": [
      "deleteKeyResult"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/key_result/{key_result_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key_result_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Key Result",
    "parameterDescriptions": {
      "key_result_id": "8480-49bc-8c57-e569747efe93 (uuid)"
    }
  },
  "InviteGuestToWorkspace": {
    "accessPath": [
      "inviteGuestToWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "can_edit_tags",
      "can_see_time_spent",
      "can_see_time_estimated",
      "can_create_views",
      "can_see_points_estimated",
      "custom_role_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/guest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Invite Guest To Workspace",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetGuest": {
    "accessPath": [
      "getGuest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Guest",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "EditGuestOnWorkspace": {
    "accessPath": [
      "editGuestOnWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "can_see_points_estimated",
      "can_edit_tags",
      "can_see_time_spent",
      "can_see_time_estimated",
      "can_create_views",
      "custom_role_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/team/{team_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit Guest On Workspace",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "RemoveGuestFromWorkspace": {
    "accessPath": [
      "removeGuestFromWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/team/{team_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove Guest From Workspace",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "AddGuestToTask": {
    "accessPath": [
      "addGuestToTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permission_level"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_shared",
      "custom_task_ids",
      "team_id"
    ],
    "description": "Add Guest To Task",
    "parameterDescriptions": {
      "include_shared": "Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`.",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "RemoveGuestFromTask": {
    "accessPath": [
      "removeGuestFromTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/task/{task_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_shared",
      "custom_task_ids",
      "team_id"
    ],
    "description": "Remove Guest From Task",
    "parameterDescriptions": {
      "include_shared": "Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`.",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "AddGuestToList": {
    "accessPath": [
      "addGuestToList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permission_level"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/list/{list_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_shared"
    ],
    "description": "Add Guest To List",
    "parameterDescriptions": {
      "include_shared": "Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`."
    }
  },
  "RemoveGuestFromList": {
    "accessPath": [
      "removeGuestFromList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/list/{list_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_shared"
    ],
    "description": "Remove Guest From List",
    "parameterDescriptions": {
      "include_shared": "Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`."
    }
  },
  "AddGuestToFolder": {
    "accessPath": [
      "addGuestToFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permission_level"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/folder/{folder_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_shared"
    ],
    "description": "Add Guest To Folder",
    "parameterDescriptions": {
      "include_shared": "Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`."
    }
  },
  "RemoveGuestFromFolder": {
    "accessPath": [
      "removeGuestFromFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/folder/{folder_id}/guest/{guest_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id",
      "guest_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_shared"
    ],
    "description": "Remove Guest From Folder",
    "parameterDescriptions": {
      "include_shared": "Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`."
    }
  },
  "GetLists": {
    "accessPath": [
      "getLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/folder/{folder_id}/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "Get Lists"
  },
  "CreateList": {
    "accessPath": [
      "createList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "content",
      "markdown_content",
      "due_date",
      "due_date_time",
      "priority",
      "assignee",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/folder/{folder_id}/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create List"
  },
  "CreateFolderFromTemplate": {
    "accessPath": [
      "createFolderFromTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "parent_folder_id",
      "options"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/space/{space_id}/folder_template/{template_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id",
      "template_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Folder from template",
    "parameterDescriptions": {
      "space_id": "ID of the Space where the Folder will be created",
      "template_id": "ID of the Folder template to use. Template IDs include a `t-` prefix (e.g., `t-7162342`). Retrieve available template IDs using the [Get Folder Templates](#tag/Templates/operation/GetFolderTemplates) endpoint.\n"
    }
  },
  "GetFolderlessLists": {
    "accessPath": [
      "getFolderlessLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/space/{space_id}/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "Get Folderless Lists"
  },
  "CreateFolderlessList": {
    "accessPath": [
      "createFolderlessList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "content",
      "markdown_content",
      "due_date",
      "due_date_time",
      "priority",
      "assignee",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/space/{space_id}/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Folderless List"
  },
  "GetList": {
    "accessPath": [
      "getList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/list/{list_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get List",
    "parameterDescriptions": {
      "list_id": "The List ID. To find the List ID, right-click the List in your Sidebar, select Copy link, and paste the link in your URL. The last string in the URL is your List ID."
    }
  },
  "UpdateList": {
    "accessPath": [
      "updateList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "content",
      "markdown_content",
      "due_date",
      "due_date_time",
      "priority",
      "assignee",
      "status",
      "unset_status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/list/{list_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update List"
  },
  "DeleteList": {
    "accessPath": [
      "deleteList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "DELETE",
    "routeTemplate": "/api/v2/list/{list_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete List"
  },
  "AddTaskToList": {
    "accessPath": [
      "addTaskToList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/list/{list_id}/task/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id",
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Task To List"
  },
  "RemoveTaskFromList": {
    "accessPath": [
      "removeTaskFromList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/list/{list_id}/task/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id",
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove Task From List"
  },
  "GetTaskMembers": {
    "accessPath": [
      "getTaskMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/task/{task_id}/member",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Task Members"
  },
  "GetListMembers": {
    "accessPath": [
      "getListMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/list/{list_id}/member",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get List Members"
  },
  "GetCustomRoles": {
    "accessPath": [
      "getCustomRoles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/customroles",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_members"
    ],
    "description": "Get Custom Roles",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "SharedHierarchy": {
    "accessPath": [
      "sharedHierarchy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/shared",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Shared Hierarchy",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetSpaces": {
    "accessPath": [
      "getSpaces"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/space",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "Get Spaces",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "CreateSpace": {
    "accessPath": [
      "createSpace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "multiple_assignees",
      "features"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/space",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Space",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetSpace": {
    "accessPath": [
      "getSpace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/space/{space_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Space"
  },
  "UpdateSpace": {
    "accessPath": [
      "updateSpace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color",
      "private",
      "admin_can_manage",
      "multiple_assignees",
      "features"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/space/{space_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Space"
  },
  "DeleteSpace": {
    "accessPath": [
      "deleteSpace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/space/{space_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Space"
  },
  "GetSpaceTags": {
    "accessPath": [
      "getSpaceTags"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/space/{space_id}/tag",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Space Tags"
  },
  "CreateSpaceTag": {
    "accessPath": [
      "createSpaceTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "tag"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/space/{space_id}/tag",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Space Tag"
  },
  "EditSpaceTag": {
    "accessPath": [
      "editSpaceTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "tag"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/space/{space_id}/tag/{tag_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id",
      "tag_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit Space Tag"
  },
  "DeleteSpaceTag": {
    "accessPath": [
      "deleteSpaceTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "tag"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/space/{space_id}/tag/{tag_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id",
      "tag_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Space Tag"
  },
  "AddTagToTask": {
    "accessPath": [
      "addTagToTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/tag/{tag_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "tag_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Add Tag To Task",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "RemoveTagFromTask": {
    "accessPath": [
      "removeTagFromTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "DELETE",
    "routeTemplate": "/api/v2/task/{task_id}/tag/{tag_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "tag_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Remove Tag From Task",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "GetTasks": {
    "accessPath": [
      "getTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/list/{list_id}/task",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived",
      "include_markdown_description",
      "page",
      "order_by",
      "reverse",
      "subtasks",
      "statuses",
      "include_closed",
      "include_timl",
      "assignees",
      "watchers",
      "tags",
      "due_date_gt",
      "due_date_lt",
      "date_created_gt",
      "date_created_lt",
      "date_updated_gt",
      "date_updated_lt",
      "date_done_gt",
      "date_done_lt",
      "custom_fields",
      "custom_field",
      "custom_items"
    ],
    "description": "Get Tasks",
    "parameterDescriptions": {
      "list_id": "To find the list_id: \\ 1. In the Sidebar, hover over the List and click the **ellipsis ...** menu. \\ 2. Select **Copy link.** \\ 3. Use the copied URL to find the list_id. The list_id is the number that follows /li in the URL.",
      "include_markdown_description": "To return task descriptions in Markdown format, use `?include_markdown_description=true`.",
      "page": "Page to fetch (starts at 0).",
      "order_by": "Order by a particular field. By default, tasks are ordered by `created`.\\\n \\\nOptions include: `id`, `created`, `updated`, and `due_date`.",
      "reverse": "Tasks are displayed in reverse order.",
      "subtasks": "Include or exclude subtasks. By default, subtasks are excluded.",
      "statuses": "Filter by statuses. To include closed tasks, use the `include_closed` parameter. \\\n \\\nFor example: \\\n \\\n`?statuses[]=to%20do&statuses[]=in%20progress`",
      "include_closed": "Include or excluse closed tasks. By default, they are excluded.\\\n \\\nTo include closed tasks, use `include_closed: true`.",
      "include_timl": "Include Tasks in Multiple Lists. By default, tasks that exist in multiple lists are excluded from the response.\\\n \\\nTo include tasks that exist in multiple lists, use `include_timl: true`.",
      "assignees": "Filter by Assignees. For example: \\\n \\\n`?assignees[]=1234&assignees[]=5678`",
      "watchers": "Filter by watchers.",
      "tags": "Filter by tags. For example: \\\n \\\n`?tags[]=tag1&tags[]=this%20tag`",
      "due_date_gt": "Filter by due date greater than Unix time in milliseconds.",
      "due_date_lt": "Filter by due date less than Unix time in milliseconds.",
      "date_created_gt": "Filter by date created greater than Unix time in milliseconds.",
      "date_created_lt": "Filter by date created less than Unix time in milliseconds.",
      "date_updated_gt": "Filter by date updated greater than Unix time in milliseconds.",
      "date_updated_lt": "Filter by date updated less than Unix time in milliseconds.",
      "date_done_gt": "Filter by date done greater than Unix time in milliseconds.",
      "date_done_lt": "Filter by date done less than Unix time in milliseconds.",
      "custom_fields": "Include tasks with specific values in one or more Custom Fields. Custom Relationships are included.\\\n \\\nFor example: `?custom_fields=[{\"field_id\":\"abcdefghi12345678\",\"operator\":\"=\",\"value\":\"1234\"},{\"field_id\":\"jklmnop123456\",\"operator\":\"<\",\"value\":\"5\"}]`\\\n \\\nOnly set Custom Field values display in the `value` property of the `custom_fields` parameter. If you want to include tasks with specific values in only one Custom Field, use `custom_field` instead.\\\n \\\nLearn more about [filtering using Custom Fields.](doc:taskfilters)",
      "custom_field": "Include tasks with specific values in only one Custom Field. This Custom Field can be a Custom Relationship.",
      "custom_items": "Filter by custom task types. For example: \\\n \\\n`?custom_items[]=0&custom_items[]=1300` \\\n \\\nIncluding `0` returns tasks. Including `1` returns Milestones. Including any other number returns the custom task type as defined in your Workspace."
    }
  },
  "CreateTask": {
    "accessPath": [
      "createTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "assignees",
      "archived",
      "group_assignees",
      "tags",
      "status",
      "priority",
      "due_date",
      "due_date_time",
      "time_estimate",
      "start_date",
      "start_date_time",
      "points",
      "notify_all",
      "parent",
      "markdown_content",
      "links_to",
      "check_required_custom_fields",
      "custom_fields",
      "custom_item_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/list/{list_id}/task",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Task"
  },
  "GetTask": {
    "accessPath": [
      "getTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/task/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id",
      "include_subtasks",
      "include_markdown_description",
      "custom_fields"
    ],
    "description": "Get Task",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by its custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`.",
      "include_subtasks": "Include subtasks, default false",
      "include_markdown_description": "To return task descriptions in Markdown format, use `?include_markdown_description=true`.",
      "custom_fields": "Include tasks with specific values in one or more Custom Fields. Custom Relationships are included.\\\n \\\nFor example: `?custom_fields=[{\"field_id\":\"abcdefghi12345678\",\"operator\":\"=\",\"value\":\"1234\"},{\"field_id\":\"jklmnop123456\",\"operator\":\"<\",\"value\":\"5\"}]`\\\n \\\nOnly set Custom Field values display in the `value` property of the `custom_fields` parameter. If you want to include tasks with specific values in only one Custom Field, use `custom_field` instead.\\\n \\\nLearn more about [filtering using Custom Fields.](doc:filtertasks)"
    }
  },
  "UpdateTask": {
    "accessPath": [
      "updateTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_item_id",
      "name",
      "description",
      "markdown_content",
      "status",
      "priority",
      "due_date",
      "due_date_time",
      "parent",
      "time_estimate",
      "start_date",
      "start_date_time",
      "points",
      "assignees",
      "group_assignees",
      "watchers",
      "archived"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/task/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Update Task",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by its custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "DeleteTask": {
    "accessPath": [
      "deleteTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "DELETE",
    "routeTemplate": "/api/v2/task/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Delete Task",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by its custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "GetFilteredTeamTasks": {
    "accessPath": [
      "getFilteredTeamTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_Id}/task",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_Id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "order_by",
      "reverse",
      "subtasks",
      "space_ids[]",
      "project_ids[]",
      "list_ids[]",
      "statuses[]",
      "include_closed",
      "assignees[]",
      "tags[]",
      "due_date_gt",
      "due_date_lt",
      "date_created_gt",
      "date_created_lt",
      "date_updated_gt",
      "date_updated_lt",
      "date_done_gt",
      "date_done_lt",
      "custom_fields",
      "parent",
      "include_markdown_description",
      "custom_items[]"
    ],
    "description": "Get Filtered Team Tasks",
    "parameterDescriptions": {
      "team_Id": "Workspace ID",
      "page": "Page to fetch (starts at 0).",
      "order_by": "Order by a particular field. By default, tasks are ordered by `created`.\\\n \\\nOptions include: `id`, `created`, `updated`, and `due_date`.",
      "reverse": "Tasks are displayed in reverse order.",
      "subtasks": "Include or exclude subtasks. By default, subtasks are excluded.",
      "space_ids[]": "Filter by Spaces. For example: \\\n \\\n`?space_ids[]=1234&space_ids[]=6789`",
      "project_ids[]": "Filter by Folders. For example: \\\n \\\n`?project_ids[]=1234&project_ids[]=6789`",
      "list_ids[]": "Filter by Lists. For example: \\\n \\\n`?list_ids[]=1234&list_ids[]=6789` ",
      "statuses[]": "Filter by statuses. Use `%20` to represent a space character. To include closed tasks, use the `include_closed` parameter. \\\n \\\nFor example: \\\n \\\n`?statuses[]=to%20do&statuses[]=in%20progress`",
      "include_closed": "Include or excluse closed tasks. By default, they are excluded.\\\n \\\nTo include closed tasks, use `include_closed: true`.",
      "assignees[]": "Filter by Assignees using people's ClickUp user id. For example: \\\n \\\n`?assignees[]=1234&assignees[]=5678`",
      "tags[]": "Filter by tags. User `%20` to represent a space character. For example: \\\n \\\n`?tags[]=tag1&tags[]=this%20tag`",
      "due_date_gt": "Filter by due date greater than Unix time in milliseconds.",
      "due_date_lt": "Filter by due date less than Unix time in milliseconds.",
      "date_created_gt": "Filter by date created greater than Unix time in milliseconds.",
      "date_created_lt": "Filter by date created less than Unix time in milliseconds.",
      "date_updated_gt": "Filter by date updated greater than Unix time in milliseconds.",
      "date_updated_lt": "Filter by date updated less than Unix time in milliseconds.",
      "date_done_gt": "Filter by date done greater than Unix time in milliseconds.",
      "date_done_lt": "Filter by date done less than Unix time in milliseconds.",
      "custom_fields": "Include tasks with specific values in one or more Custom Fields. Custom Relationships are included.\\\n \\\nFor example: `?custom_fields=[{\"field_id\":\"abcdefghi12345678\",\"operator\":\"=\",\"value\":\"1234\"}{\"field_id\":\"jklmnop123456\",\"operator\":\"<\",\"value\":\"5\"}]`\\\n \\\nOnly set Custom Field values display in the `value` property of the `custom_fields` parameter. The `=` operator isn't supported with Label Custom Fields.\\\n \\\nLearn more about [filtering using Custom Fields.](doc:taskfilters)",
      "parent": "Include the parent task ID to return subtasks.",
      "include_markdown_description": "To return task descriptions in Markdown format, use `?include_markdown_description=true`.",
      "custom_items[]": "Filter by custom task types. For example: \\\n \\\n`?custom_items[]=0&custom_items[]=1300` \\\n \\\nIncluding `0` returns tasks. Including `1` returns Milestones. Including any other number returns the custom task type as defined in your Workspace."
    }
  },
  "mergeTasks": {
    "accessPath": [
      "mergeTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "source_task_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge Tasks",
    "parameterDescriptions": {
      "task_id": "ID of the target task that other tasks will be merged into."
    }
  },
  "GetTask'sTimeinStatus": {
    "accessPath": [
      "getTaskSTimeinStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/task/{task_id}/time_in_status",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Get Task's Time in Status",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "GetBulkTasks'TimeinStatus": {
    "accessPath": [
      "getBulkTasksTimeinStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/task/bulk_time_in_status/task_ids",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "task_ids",
      "custom_task_ids",
      "team_id"
    ],
    "description": "Get Bulk Tasks' Time in Status",
    "parameterDescriptions": {
      "task_ids": "Include this paramater once per `task_id`.\nYou can include up to 100 task ids per request.\nFor example: `task_ids=3cuh&task_ids=g4fs`",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "GetTaskTemplates": {
    "accessPath": [
      "getTaskTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/taskTemplate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page"
    ],
    "description": "Get Task Templates",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetListTemplates": {
    "accessPath": [
      "getListTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/list_template",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get List Templates",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetFolderTemplates": {
    "accessPath": [
      "getFolderTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/folder_template",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Folder Templates",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "CreateTaskFromTemplate": {
    "accessPath": [
      "createTaskFromTemplate"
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
    "routeTemplate": "/api/v2/list/{list_id}/taskTemplate/{template_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id",
      "template_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Task From Template"
  },
  "CreateFolderListFromTemplate": {
    "accessPath": [
      "createFolderListFromTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "options"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/folder/{folder_id}/list_template/{template_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id",
      "template_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create List From Template in Folder",
    "parameterDescriptions": {
      "folder_id": "ID of the Folder where the List will be created",
      "template_id": "ID of the List template to use. Template IDs include a `t-` prefix (e.g., `t-15363293`). Retrieve available template IDs using the [Get List Templates](#tag/Templates/operation/GetListTemplates) endpoint.\n"
    }
  },
  "CreateSpaceListFromTemplate": {
    "accessPath": [
      "createSpaceListFromTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "options"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/space/{space_id}/list_template/{template_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id",
      "template_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create List From Template in Space",
    "parameterDescriptions": {
      "space_id": "ID of the Space where the List will be created",
      "template_id": "ID of the List template to use. Template IDs include a `t-` prefix (e.g., `t-15363293`). Retrieve available template IDs using the [Get List Templates](#tag/Templates/operation/GetListTemplates) endpoint.\n"
    }
  },
  "GetWorkspaceseats": {
    "accessPath": [
      "getWorkspaceseats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/seats",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Workspace seats",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetWorkspaceplan": {
    "accessPath": [
      "getWorkspaceplan"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/plan",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Workspace Plan",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "CreateUserGroup": {
    "accessPath": [
      "createUserGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "handle",
      "members"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/group",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Group",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetCustomItems": {
    "accessPath": [
      "getCustomItems"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/custom_item",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Custom Task Types",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "UpdateTeam": {
    "accessPath": [
      "updateTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "handle",
      "members"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/group/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Group",
    "parameterDescriptions": {
      "group_id": "User Group ID"
    }
  },
  "DeleteTeam": {
    "accessPath": [
      "deleteTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/group/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Group",
    "parameterDescriptions": {
      "group_id": "User Group ID"
    }
  },
  "GetTeams1": {
    "accessPath": [
      "getTeams1"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/group",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "team_id",
      "group_ids"
    ],
    "description": "Get Groups",
    "parameterDescriptions": {
      "team_id": "Workspace ID. **Note**: For this endpoint, `team_id`` is a required query parameter.",
      "group_ids": "Enter one or more User Group IDs to retrieve information about specific User Group(s).\\\n \\\nFor example: \\\n \\\n`?team_id=12456&group_ids=ABC12345&group_ids=DEF98765`"
    }
  },
  "Gettrackedtime": {
    "accessPath": [
      "gettrackedtime"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/task/{task_id}/time",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Get tracked time",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "Tracktime": {
    "accessPath": [
      "tracktime"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "start",
      "end",
      "time"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/task/{task_id}/time",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Track time",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "Edittimetracked": {
    "accessPath": [
      "edittimetracked"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "start",
      "end",
      "time"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/task/{task_id}/time/{interval_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "interval_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Edit time tracked",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "Deletetimetracked": {
    "accessPath": [
      "deletetimetracked"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "DELETE",
    "routeTemplate": "/api/v2/task/{task_id}/time/{interval_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id",
      "interval_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Delete time tracked",
    "parameterDescriptions": {
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "Gettimeentrieswithinadaterange": {
    "accessPath": [
      "gettimeentrieswithinadaterange"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_Id}/time_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_Id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_date",
      "end_date",
      "assignee",
      "include_task_tags",
      "include_location_names",
      "include_approval_history",
      "include_approval_details",
      "space_id",
      "folder_id",
      "list_id",
      "task_id",
      "custom_task_ids",
      "team_id",
      "is_billable"
    ],
    "description": "Get time entries within a date range",
    "parameterDescriptions": {
      "team_Id": "Workspace ID",
      "start_date": "Unix time in milliseconds",
      "end_date": "Unix time in milliseconds",
      "assignee": "Filter by `user_id`. For multiple assignees, separate `user_id` using commas.\\\n \\\n **Example:** `assignee=1234,9876`\\\n \\\n***Note:** Only Workspace Owners/Admins have access to do this.*",
      "include_task_tags": "Include task tags in the response for time entries associated with tasks.",
      "include_location_names": "Include the names of the List, Folder, and Space along with the `list_id`,`folder_id`, and `space_id`.",
      "include_approval_history": "Include the history of the approval for each time entry. Adds status changes, notes, and approvers.",
      "include_approval_details": "Include the details of the approval for each time entry. Adds Approver ID, Approved Time, List of Approvers, and Approval Status.",
      "space_id": "Only include time entries associated with tasks in a specific Space.",
      "folder_id": "Only include time entries associated with tasks in a specific Folder.",
      "list_id": "Only include time entries associated with tasks in a specific List.",
      "task_id": "Only include time entries associated with a specific task.",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`.",
      "is_billable": "Include only billable time entries by using a value of `true` or only non-billable time entries by using a value of `false`.\\\n \\\nFor example: `?is_billable=true`."
    }
  },
  "Createatimeentry": {
    "accessPath": [
      "createatimeentry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "tags",
      "start",
      "stop",
      "end",
      "billable",
      "duration",
      "assignee",
      "tid"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_Id}/time_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_Id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Create a time entry",
    "parameterDescriptions": {
      "team_Id": "Workspace ID",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "Getsingulartimeentry": {
    "accessPath": [
      "getsingulartimeentry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/{timer_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "timer_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_task_tags",
      "include_location_names",
      "include_approval_history",
      "include_approval_details"
    ],
    "description": "Get singular time entry",
    "parameterDescriptions": {
      "team_id": "Workspace ID",
      "timer_id": "The ID of a time entry. \\\n \\\nThis can be found using the [Get Time Entries Within a Date Range](ref:gettimeentrieswithinadaterange) endpoint.",
      "include_task_tags": "Include task tags in the response for time entries associated with tasks.",
      "include_location_names": "Include the names of the List, Folder, and Space along with `list_id`,`folder_id`, and `space_id`.",
      "include_approval_history": "Include the history of the approval for the time entry.",
      "include_approval_details": "Include the details of the approval for the time entry."
    }
  },
  "UpdateatimeEntry": {
    "accessPath": [
      "updateatimeEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "tags",
      "tag_action",
      "start",
      "end",
      "tid",
      "billable",
      "duration"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/{timer_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "timer_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "argumentNames": {
      "query:team_id": "queryTeamId"
    },
    "description": "Update a time Entry",
    "parameterDescriptions": {
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`."
    }
  },
  "DeleteatimeEntry": {
    "accessPath": [
      "deleteatimeEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "DELETE",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/{timer_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "timer_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a time Entry",
    "parameterDescriptions": {
      "team_id": "Workspace ID",
      "timer_id": "Array of timer ids to delete separated by commas"
    }
  },
  "Gettimeentryhistory": {
    "accessPath": [
      "gettimeentryhistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/{timer_id}/history",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "timer_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get time entry history",
    "parameterDescriptions": {
      "team_id": "Workspace ID",
      "timer_id": "The ID of a time entry. \\\n \\\nThis can be found using the [Get Time Entries Within a Date Range](ref:gettimeentrieswithinadaterange) endpoint."
    }
  },
  "Getrunningtimeentry": {
    "accessPath": [
      "getrunningtimeentry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/current",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "assignee"
    ],
    "description": "Get running time entry",
    "parameterDescriptions": {
      "team_id": "Workspace ID",
      "assignee": "user id"
    }
  },
  "Getalltagsfromtimeentries": {
    "accessPath": [
      "getalltagsfromtimeentries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get all tags from time entries",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "Addtagsfromtimeentries": {
    "accessPath": [
      "addtagsfromtimeentries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "time_entry_ids",
      "tags"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add tags from time entries",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "Changetagnamesfromtimeentries": {
    "accessPath": [
      "changetagnamesfromtimeentries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "new_name",
      "tag_bg",
      "tag_fg"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Change tag names from time entries",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "Removetagsfromtimeentries": {
    "accessPath": [
      "removetagsfromtimeentries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "time_entry_ids",
      "tags"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove tags from time entries",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "StartatimeEntry": {
    "accessPath": [
      "startatimeEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "tags",
      "tid",
      "billable"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_Id}/time_entries/start",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_Id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "custom_task_ids",
      "team_id"
    ],
    "description": "Start a time Entry",
    "parameterDescriptions": {
      "team_Id": "Workspace ID",
      "custom_task_ids": "If you want to reference a task by it's custom task id, this value must be `true`.",
      "team_id": "When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.\n \\\nFor example: `custom_task_ids=true&team_id=123`."
    }
  },
  "StopatimeEntry": {
    "accessPath": [
      "stopatimeEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Content-Type"
    ],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/time_entries/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop a time Entry",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "InviteUserToWorkspace": {
    "accessPath": [
      "inviteUserToWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "email",
      "admin",
      "custom_role_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/user",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Invite User To Workspace",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetUser": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/user/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_shared"
    ],
    "description": "Get User",
    "parameterDescriptions": {
      "team_id": "Workspace ID",
      "include_shared": "Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`."
    }
  },
  "EditUserOnWorkspace": {
    "accessPath": [
      "editUserOnWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "username",
      "admin",
      "custom_role_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/team/{team_id}/user/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit User On Workspace",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "RemoveUserFromWorkspace": {
    "accessPath": [
      "removeUserFromWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/team/{team_id}/user/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id",
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove User From Workspace",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetTeamViews": {
    "accessPath": [
      "getTeamViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/view",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Workspace (Everything level) Views",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "CreateTeamView": {
    "accessPath": [
      "createTeamView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "grouping",
      "divide",
      "sorting",
      "filters",
      "columns",
      "team_sidebar",
      "settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/view",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Workspace (Everything level) View",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "GetSpaceViews": {
    "accessPath": [
      "getSpaceViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/space/{space_id}/view",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Space Views"
  },
  "CreateSpaceView": {
    "accessPath": [
      "createSpaceView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "grouping",
      "divide",
      "sorting",
      "filters",
      "columns",
      "team_sidebar",
      "settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/space/{space_id}/view",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "space_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Space View"
  },
  "GetFolderViews": {
    "accessPath": [
      "getFolderViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/folder/{folder_id}/view",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Folder Views"
  },
  "CreateFolderView": {
    "accessPath": [
      "createFolderView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "grouping",
      "divide",
      "sorting",
      "filters",
      "columns",
      "team_sidebar",
      "settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/folder/{folder_id}/view",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "folder_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Folder View"
  },
  "GetListViews": {
    "accessPath": [
      "getListViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/list/{list_id}/view",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get List Views"
  },
  "CreateListView": {
    "accessPath": [
      "createListView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "grouping",
      "divide",
      "sorting",
      "filters",
      "columns",
      "team_sidebar",
      "settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/list/{list_id}/view",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create List View"
  },
  "GetView": {
    "accessPath": [
      "getView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/view/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get View"
  },
  "UpdateView": {
    "accessPath": [
      "updateView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "parent",
      "grouping",
      "divide",
      "sorting",
      "filters",
      "columns",
      "team_sidebar",
      "settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/view/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update View"
  },
  "DeleteView": {
    "accessPath": [
      "deleteView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/view/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete View",
    "parameterDescriptions": {
      "view_id": "105 (string)"
    }
  },
  "GetViewTasks": {
    "accessPath": [
      "getViewTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/view/{view_id}/task",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page"
    ],
    "description": "Get View Tasks",
    "parameterDescriptions": {
      "view_id": "105 (string)"
    }
  },
  "GetWebhooks": {
    "accessPath": [
      "getWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/team/{team_id}/webhook",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Webhooks",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "CreateWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoint",
      "events",
      "space_id",
      "folder_id",
      "list_id",
      "task_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/team/{team_id}/webhook",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Webhook",
    "parameterDescriptions": {
      "team_id": "Workspace ID"
    }
  },
  "UpdateWebhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoint",
      "events",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v2/webhook/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Webhook",
    "parameterDescriptions": {
      "webhook_id": "e506-4a29-9d42-26e504e3435e (uuid)"
    }
  },
  "DeleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v2/webhook/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Webhook",
    "parameterDescriptions": {
      "webhook_id": "e506-4a29-9d42-26e504e3435e (uuid)"
    }
  }
} satisfies ToolRuntimeMetadataMap;
