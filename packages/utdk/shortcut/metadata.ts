import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listCategories": {
    "accessPath": [
      "listCategories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/categories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Categories"
  },
  "createCategory": {
    "accessPath": [
      "createCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color",
      "external_id",
      "type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/categories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Category"
  },
  "getCategory": {
    "accessPath": [
      "getCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/categories/{category-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "category-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Category",
    "parameterDescriptions": {
      "category-public-id": "The unique ID of the Category."
    }
  },
  "updateCategory": {
    "accessPath": [
      "updateCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "color",
      "archived"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/categories/{category-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "category-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Category",
    "parameterDescriptions": {
      "category-public-id": "The unique ID of the Category you wish to update."
    }
  },
  "deleteCategory": {
    "accessPath": [
      "deleteCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/categories/{category-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "category-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Category",
    "parameterDescriptions": {
      "category-public-id": "The unique ID of the Category."
    }
  },
  "listCategoryMilestones": {
    "accessPath": [
      "listCategoryMilestones"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/categories/{category-public-id}/milestones",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "category-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Category Milestones",
    "parameterDescriptions": {
      "category-public-id": "The unique ID of the Category."
    }
  },
  "listCategoryObjectives": {
    "accessPath": [
      "listCategoryObjectives"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/categories/{category-public-id}/objectives",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "category-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Category Objectives",
    "parameterDescriptions": {
      "category-public-id": "The unique ID of the Category."
    }
  },
  "listCustomFields": {
    "accessPath": [
      "listCustomFields"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/custom-fields",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Custom Fields"
  },
  "getCustomField": {
    "accessPath": [
      "getCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/custom-fields/{custom-field-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom-field-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Custom Field",
    "parameterDescriptions": {
      "custom-field-public-id": "The unique ID of the CustomField."
    }
  },
  "updateCustomField": {
    "accessPath": [
      "updateCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enabled",
      "name",
      "values",
      "icon_set_identifier",
      "description",
      "before_id",
      "after_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/custom-fields/{custom-field-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom-field-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Custom Field",
    "parameterDescriptions": {
      "custom-field-public-id": "The unique ID of the CustomField."
    }
  },
  "deleteCustomField": {
    "accessPath": [
      "deleteCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/custom-fields/{custom-field-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom-field-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Custom Field",
    "parameterDescriptions": {
      "custom-field-public-id": "The unique ID of the CustomField."
    }
  },
  "listDocs": {
    "accessPath": [
      "listDocs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/documents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Docs"
  },
  "createDoc": {
    "accessPath": [
      "createDoc"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "content",
      "content_format"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/documents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Doc"
  },
  "getDoc": {
    "accessPath": [
      "getDoc"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/documents/{doc-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "doc-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "content_format"
    ],
    "description": "Get Doc",
    "parameterDescriptions": {
      "doc-public-id": "The Doc's public ID",
      "content_format": "Default content_format: markdown. Format of the content to return. If 'html', includes HTML content in response."
    }
  },
  "updateDoc": {
    "accessPath": [
      "updateDoc"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "content",
      "content_format"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/documents/{doc-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "doc-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Doc",
    "parameterDescriptions": {
      "doc-public-id": "The Doc's public ID"
    }
  },
  "deleteDoc": {
    "accessPath": [
      "deleteDoc"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content_format"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/documents/{doc-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "doc-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Doc",
    "parameterDescriptions": {
      "doc-public-id": "The Doc's public ID"
    }
  },
  "listDocumentEpics": {
    "accessPath": [
      "listDocumentEpics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/documents/{doc-public-id}/epics",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "doc-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Document Epics",
    "parameterDescriptions": {
      "doc-public-id": "The public ID of the Document."
    }
  },
  "linkDocumentToEpic": {
    "accessPath": [
      "linkDocumentToEpic"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/documents/{doc-public-id}/epics/{epic-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "doc-public-id",
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Link Document to Epic",
    "parameterDescriptions": {
      "doc-public-id": "The public ID of the Document.",
      "epic-public-id": "The public ID of the Epic."
    }
  },
  "unlinkDocumentFromEpic": {
    "accessPath": [
      "unlinkDocumentFromEpic"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/documents/{doc-public-id}/epics/{epic-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "doc-public-id",
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unlink Document from Epic",
    "parameterDescriptions": {
      "doc-public-id": "The public ID of the Document.",
      "epic-public-id": "The public ID of the Epic."
    }
  },
  "listEntityTemplates": {
    "accessPath": [
      "listEntityTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/entity-templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Entity Templates"
  },
  "createEntityTemplate": {
    "accessPath": [
      "createEntityTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "author_id",
      "story_contents"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/entity-templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Entity Template"
  },
  "disableStoryTemplates": {
    "accessPath": [
      "disableStoryTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/entity-templates/disable",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Disable Story Templates"
  },
  "enableStoryTemplates": {
    "accessPath": [
      "enableStoryTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/entity-templates/enable",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Enable Story Templates"
  },
  "getEntityTemplate": {
    "accessPath": [
      "getEntityTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/entity-templates/{entity-template-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "entity-template-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Entity Template",
    "parameterDescriptions": {
      "entity-template-public-id": "The unique ID of the entity template."
    }
  },
  "updateEntityTemplate": {
    "accessPath": [
      "updateEntityTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "story_contents"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/entity-templates/{entity-template-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "entity-template-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Entity Template",
    "parameterDescriptions": {
      "entity-template-public-id": "The unique ID of the template to be updated."
    }
  },
  "deleteEntityTemplate": {
    "accessPath": [
      "deleteEntityTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/entity-templates/{entity-template-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "entity-template-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Entity Template",
    "parameterDescriptions": {
      "entity-template-public-id": "The unique ID of the entity template."
    }
  },
  "getEpicWorkflow": {
    "accessPath": [
      "getEpicWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epic-workflow",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Epic Workflow"
  },
  "listEpics": {
    "accessPath": [
      "listEpics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includes_description"
    ],
    "description": "List Epics",
    "parameterDescriptions": {
      "includes_description": "A true/false boolean indicating whether to return Epics with their descriptions."
    }
  },
  "createEpic": {
    "accessPath": [
      "createEpic"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "labels",
      "completed_at_override",
      "objective_ids",
      "name",
      "planned_start_date",
      "state",
      "milestone_id",
      "requested_by_id",
      "size",
      "epic_state_id",
      "started_at_override",
      "group_id",
      "updated_at",
      "follower_ids",
      "group_ids",
      "converted_from_story_id",
      "owner_ids",
      "external_id",
      "deadline",
      "created_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/epics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Epic"
  },
  "listEpicsPaginated": {
    "accessPath": [
      "listEpicsPaginated"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics/paginated",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includes_description",
      "page",
      "page_size"
    ],
    "description": "List Epics Paginated",
    "parameterDescriptions": {
      "includes_description": "A true/false boolean indicating whether to return Epics with their descriptions.",
      "page": "The page number to return, starting with 1. Defaults to 1.",
      "page_size": "The number of Epics to return per page. Minimum 1, maximum 250, default 10."
    }
  },
  "getEpic": {
    "accessPath": [
      "getEpic"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics/{epic-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Epic",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic."
    }
  },
  "updateEpic": {
    "accessPath": [
      "updateEpic"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "archived",
      "labels",
      "completed_at_override",
      "objective_ids",
      "name",
      "planned_start_date",
      "state",
      "milestone_id",
      "requested_by_id",
      "size",
      "epic_state_id",
      "started_at_override",
      "group_id",
      "follower_ids",
      "group_ids",
      "owner_ids",
      "external_id",
      "before_id",
      "after_id",
      "deadline"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/epics/{epic-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Epic",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic."
    }
  },
  "deleteEpic": {
    "accessPath": [
      "deleteEpic"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/epics/{epic-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Epic",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic."
    }
  },
  "listEpicComments": {
    "accessPath": [
      "listEpicComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Epic Comments",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic."
    }
  },
  "createEpicComment": {
    "accessPath": [
      "createEpicComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "text",
      "author_id",
      "created_at",
      "updated_at",
      "external_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Epic Comment",
    "parameterDescriptions": {
      "epic-public-id": "The ID of the associated Epic."
    }
  },
  "getEpicComment": {
    "accessPath": [
      "getEpicComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/comments/{comment-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Epic Comment",
    "parameterDescriptions": {
      "epic-public-id": "The ID of the associated Epic.",
      "comment-public-id": "The ID of the Comment."
    }
  },
  "createEpicCommentComment": {
    "accessPath": [
      "createEpicCommentComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "text",
      "author_id",
      "created_at",
      "updated_at",
      "external_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/comments/{comment-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Epic Comment Comment",
    "parameterDescriptions": {
      "epic-public-id": "The ID of the associated Epic.",
      "comment-public-id": "The ID of the parent Epic Comment."
    }
  },
  "updateEpicComment": {
    "accessPath": [
      "updateEpicComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/comments/{comment-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Epic Comment",
    "parameterDescriptions": {
      "epic-public-id": "The ID of the associated Epic.",
      "comment-public-id": "The ID of the Comment."
    }
  },
  "deleteEpicComment": {
    "accessPath": [
      "deleteEpicComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/comments/{comment-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Epic Comment",
    "parameterDescriptions": {
      "epic-public-id": "The ID of the associated Epic.",
      "comment-public-id": "The ID of the Comment."
    }
  },
  "listEpicDocuments": {
    "accessPath": [
      "listEpicDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/documents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Epic Documents",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic."
    }
  },
  "getEpicHealth": {
    "accessPath": [
      "getEpicHealth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/health",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Epic Health",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic."
    }
  },
  "createEpicHealth": {
    "accessPath": [
      "createEpicHealth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/health",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Epic Health",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic."
    }
  },
  "listEpicHealths": {
    "accessPath": [
      "listEpicHealths"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/health-history",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Epic Healths",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic."
    }
  },
  "listEpicStories": {
    "accessPath": [
      "listEpicStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/epics/{epic-public-id}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "epic-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includes_description"
    ],
    "description": "List Epic Stories",
    "parameterDescriptions": {
      "epic-public-id": "The unique ID of the Epic.",
      "includes_description": "A true/false boolean indicating whether to return Stories with their descriptions."
    }
  },
  "getExternalLinkStories": {
    "accessPath": [
      "getExternalLinkStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/external-link/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "external_link"
    ],
    "description": "Get External Link Stories",
    "parameterDescriptions": {
      "external_link": "The external link associated with one or more stories."
    }
  },
  "listFiles": {
    "accessPath": [
      "listFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Files"
  },
  "uploadFiles": {
    "accessPath": [
      "uploadFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "story_id",
      "file0",
      "file1",
      "file2",
      "file3"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload Files"
  },
  "getFile": {
    "accessPath": [
      "getFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/files/{file-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get File",
    "parameterDescriptions": {
      "file-public-id": "The File’s unique ID."
    }
  },
  "updateFile": {
    "accessPath": [
      "updateFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "created_at",
      "updated_at",
      "name",
      "uploader_id",
      "external_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/files/{file-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update File",
    "parameterDescriptions": {
      "file-public-id": "The unique ID assigned to the file in Shortcut."
    }
  },
  "deleteFile": {
    "accessPath": [
      "deleteFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/files/{file-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete File",
    "parameterDescriptions": {
      "file-public-id": "The File’s unique ID."
    }
  },
  "listGroups": {
    "accessPath": [
      "listGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "List Groups",
    "parameterDescriptions": {
      "archived": "Filter groups by their archived state. If true, returns only archived groups. If false, returns only unarchived groups. If not provided, returns all groups"
    }
  },
  "createGroup": {
    "accessPath": [
      "createGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "card_aging_mode",
      "color",
      "card_aging_threshold_days",
      "display_icon_id",
      "mention_name",
      "name",
      "color_key",
      "member_ids",
      "workflow_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Group"
  },
  "getGroup": {
    "accessPath": [
      "getGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/groups/{group-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Group",
    "parameterDescriptions": {
      "group-public-id": "The unique ID of the Group."
    }
  },
  "updateGroup": {
    "accessPath": [
      "updateGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "archived",
      "card_aging_mode",
      "color",
      "card_aging_threshold_days",
      "display_icon_id",
      "mention_name",
      "name",
      "color_key",
      "default_workflow_id",
      "member_ids",
      "workflow_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/groups/{group-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Group",
    "parameterDescriptions": {
      "group-public-id": "The unique ID of the Group."
    }
  },
  "listGroupStories": {
    "accessPath": [
      "listGroupStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/groups/{group-public-id}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List Group Stories",
    "parameterDescriptions": {
      "group-public-id": "The unique ID of the Group.",
      "limit": "The maximum number of results to return. (Defaults to 1000, max 1000)",
      "offset": "The offset at which to begin returning results. (Defaults to 0)"
    }
  },
  "updateHealth": {
    "accessPath": [
      "updateHealth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/health/{health-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "health-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Health",
    "parameterDescriptions": {
      "health-public-id": "The unique ID of the Health record."
    }
  },
  "createGenericIntegration": {
    "accessPath": [
      "createGenericIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "webhook_url",
      "secret"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/integrations/webhook",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Generic Integration"
  },
  "getGenericIntegration": {
    "accessPath": [
      "getGenericIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/integrations/webhook/{integration-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "integration-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Generic Integration"
  },
  "deleteGenericIntegration": {
    "accessPath": [
      "deleteGenericIntegration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/integrations/webhook/{integration-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "integration-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Generic Integration"
  },
  "listIterations": {
    "accessPath": [
      "listIterations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/iterations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Iterations"
  },
  "createIteration": {
    "accessPath": [
      "createIteration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "follower_ids",
      "group_ids",
      "labels",
      "description",
      "name",
      "start_date",
      "end_date"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/iterations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Iteration"
  },
  "disableIterations": {
    "accessPath": [
      "disableIterations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/iterations/disable",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Disable Iterations"
  },
  "enableIterations": {
    "accessPath": [
      "enableIterations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/iterations/enable",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Enable Iterations"
  },
  "getIteration": {
    "accessPath": [
      "getIteration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/iterations/{iteration-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "iteration-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Iteration",
    "parameterDescriptions": {
      "iteration-public-id": "The unique ID of the Iteration."
    }
  },
  "updateIteration": {
    "accessPath": [
      "updateIteration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "follower_ids",
      "group_ids",
      "labels",
      "description",
      "name",
      "start_date",
      "end_date"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/iterations/{iteration-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "iteration-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Iteration",
    "parameterDescriptions": {
      "iteration-public-id": "The unique ID of the Iteration."
    }
  },
  "deleteIteration": {
    "accessPath": [
      "deleteIteration"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/iterations/{iteration-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "iteration-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Iteration",
    "parameterDescriptions": {
      "iteration-public-id": "The unique ID of the Iteration."
    }
  },
  "listIterationStories": {
    "accessPath": [
      "listIterationStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/iterations/{iteration-public-id}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "iteration-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includes_description"
    ],
    "description": "List Iteration Stories",
    "parameterDescriptions": {
      "iteration-public-id": "The unique ID of the Iteration.",
      "includes_description": "A true/false boolean indicating whether to return Stories with their descriptions."
    }
  },
  "getKeyResult": {
    "accessPath": [
      "getKeyResult"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/key-results/{key-result-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key-result-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Key Result",
    "parameterDescriptions": {
      "key-result-public-id": "The ID of the Key Result."
    }
  },
  "updateKeyResult": {
    "accessPath": [
      "updateKeyResult"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "initial_observed_value",
      "observed_value",
      "target_value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/key-results/{key-result-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key-result-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Key Result",
    "parameterDescriptions": {
      "key-result-public-id": "The ID of the Key Result."
    }
  },
  "listLabels": {
    "accessPath": [
      "listLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "slim"
    ],
    "description": "List Labels",
    "parameterDescriptions": {
      "slim": "A true/false boolean indicating if the slim versions of the Label should be returned."
    }
  },
  "createLabel": {
    "accessPath": [
      "createLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "color",
      "external_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Label"
  },
  "getLabel": {
    "accessPath": [
      "getLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/labels/{label-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "label-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Label",
    "parameterDescriptions": {
      "label-public-id": "The unique ID of the Label."
    }
  },
  "updateLabel": {
    "accessPath": [
      "updateLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "color",
      "archived"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/labels/{label-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "label-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Label",
    "parameterDescriptions": {
      "label-public-id": "The unique ID of the Label you wish to update."
    }
  },
  "deleteLabel": {
    "accessPath": [
      "deleteLabel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/labels/{label-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "label-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Label",
    "parameterDescriptions": {
      "label-public-id": "The unique ID of the Label."
    }
  },
  "listLabelEpics": {
    "accessPath": [
      "listLabelEpics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/labels/{label-public-id}/epics",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "label-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Label Epics",
    "parameterDescriptions": {
      "label-public-id": "The unique ID of the Label."
    }
  },
  "listLabelStories": {
    "accessPath": [
      "listLabelStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/labels/{label-public-id}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "label-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includes_description"
    ],
    "description": "List Label Stories",
    "parameterDescriptions": {
      "label-public-id": "The unique ID of the Label.",
      "includes_description": "A true/false boolean indicating whether to return Stories with their descriptions."
    }
  },
  "listLinkedFiles": {
    "accessPath": [
      "listLinkedFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/linked-files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Linked Files"
  },
  "createLinkedFile": {
    "accessPath": [
      "createLinkedFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "story_id",
      "name",
      "thumbnail_url",
      "type",
      "size",
      "uploader_id",
      "content_type",
      "url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/linked-files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Linked File"
  },
  "getLinkedFile": {
    "accessPath": [
      "getLinkedFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/linked-files/{linked-file-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "linked-file-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Linked File",
    "parameterDescriptions": {
      "linked-file-public-id": "The unique identifier of the linked file."
    }
  },
  "updateLinkedFile": {
    "accessPath": [
      "updateLinkedFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "story_id",
      "name",
      "thumbnail_url",
      "type",
      "size",
      "uploader_id",
      "url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/linked-files/{linked-file-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "linked-file-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Linked File",
    "parameterDescriptions": {
      "linked-file-public-id": "The unique identifier of the linked file."
    }
  },
  "deleteLinkedFile": {
    "accessPath": [
      "deleteLinkedFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/linked-files/{linked-file-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "linked-file-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Linked File",
    "parameterDescriptions": {
      "linked-file-public-id": "The unique identifier of the linked file."
    }
  },
  "getCurrentMemberInfo": {
    "accessPath": [
      "getCurrentMemberInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/member",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Current Member Info"
  },
  "listMembers": {
    "accessPath": [
      "listMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "org-public-id",
      "disabled"
    ],
    "description": "List Members",
    "parameterDescriptions": {
      "org-public-id": "The unique ID of the Organization to limit the list to.",
      "disabled": "Filter members by their disabled state. If true, return only disabled members. If false, return only enabled members."
    }
  },
  "getMember": {
    "accessPath": [
      "getMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/members/{member-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "member-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "org-public-id"
    ],
    "description": "Get Member",
    "parameterDescriptions": {
      "member-public-id": "The Member's unique ID.",
      "org-public-id": "The unique ID of the Organization to limit the lookup to."
    }
  },
  "listObjectives": {
    "accessPath": [
      "listObjectives"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/objectives",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Objectives"
  },
  "createObjective": {
    "accessPath": [
      "createObjective"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "state",
      "started_at_override",
      "completed_at_override",
      "categories"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/objectives",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Objective"
  },
  "getObjective": {
    "accessPath": [
      "getObjective"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/objectives/{objective-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objective-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Objective",
    "parameterDescriptions": {
      "objective-public-id": "The ID of the Objective."
    }
  },
  "updateObjective": {
    "accessPath": [
      "updateObjective"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "archived",
      "completed_at_override",
      "name",
      "state",
      "started_at_override",
      "categories",
      "before_id",
      "after_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/objectives/{objective-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objective-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Objective",
    "parameterDescriptions": {
      "objective-public-id": "The ID of the Objective."
    }
  },
  "deleteObjective": {
    "accessPath": [
      "deleteObjective"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/objectives/{objective-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objective-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Objective",
    "parameterDescriptions": {
      "objective-public-id": "The ID of the Objective."
    }
  },
  "listObjectiveEpics": {
    "accessPath": [
      "listObjectiveEpics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/objectives/{objective-public-id}/epics",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objective-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Objective Epics",
    "parameterDescriptions": {
      "objective-public-id": "The ID of the Objective."
    }
  },
  "getObjectiveHealth": {
    "accessPath": [
      "getObjectiveHealth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/objectives/{objective-public-id}/health",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objective-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Objective Health",
    "parameterDescriptions": {
      "objective-public-id": "The unique ID of the Objective."
    }
  },
  "createObjectiveHealth": {
    "accessPath": [
      "createObjectiveHealth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/objectives/{objective-public-id}/health",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objective-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Objective Health",
    "parameterDescriptions": {
      "objective-public-id": "The unique ID of the Objective."
    }
  },
  "listObjectiveHealths": {
    "accessPath": [
      "listObjectiveHealths"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/objectives/{objective-public-id}/health-history",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objective-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Objective Healths",
    "parameterDescriptions": {
      "objective-public-id": "The unique ID of the Objective."
    }
  },
  "listProjects": {
    "accessPath": [
      "listProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Projects"
  },
  "createProject": {
    "accessPath": [
      "createProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "color",
      "name",
      "start_time",
      "updated_at",
      "follower_ids",
      "external_id",
      "team_id",
      "iteration_length",
      "abbreviation",
      "created_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Project"
  },
  "getProject": {
    "accessPath": [
      "getProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/projects/{project-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Project",
    "parameterDescriptions": {
      "project-public-id": "The unique ID of the Project."
    }
  },
  "updateProject": {
    "accessPath": [
      "updateProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "archived",
      "days_to_thermometer",
      "color",
      "name",
      "follower_ids",
      "show_thermometer",
      "team_id",
      "abbreviation"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/projects/{project-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Project",
    "parameterDescriptions": {
      "project-public-id": "The unique ID of the Project."
    }
  },
  "deleteProject": {
    "accessPath": [
      "deleteProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/projects/{project-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Project",
    "parameterDescriptions": {
      "project-public-id": "The unique ID of the Project."
    }
  },
  "listStories": {
    "accessPath": [
      "listStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/projects/{project-public-id}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includes_description"
    ],
    "description": "List Stories",
    "parameterDescriptions": {
      "project-public-id": "The unique ID of the Project.",
      "includes_description": "A true/false boolean indicating whether to return Stories with their descriptions."
    }
  },
  "listRepositories": {
    "accessPath": [
      "listRepositories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/repositories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Repositories"
  },
  "getRepository": {
    "accessPath": [
      "getRepository"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/repositories/{repo-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "repo-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Repository",
    "parameterDescriptions": {
      "repo-public-id": "The unique ID of the Repository."
    }
  },
  "search": {
    "accessPath": [
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "page_size",
      "detail",
      "next",
      "entity_types"
    ],
    "description": "Search",
    "parameterDescriptions": {
      "query": "See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators)",
      "page_size": "The number of search results to include in a page. Minimum of 1 and maximum of 250.",
      "detail": "The amount of detail included in each result item.\n   \"full\" will include all descriptions and comments and more fields on\n   related items such as pull requests, branches and tasks.\n   \"slim\" omits larger fulltext fields such as descriptions and comments\n   and only references related items by id.\n   The default is \"full\".",
      "next": "The next page token.",
      "entity_types": "A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story."
    }
  },
  "searchDocuments": {
    "accessPath": [
      "searchDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search/documents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "title",
      "archived",
      "created_by_me",
      "followed_by_me",
      "page_size",
      "next"
    ],
    "description": "Search Documents",
    "parameterDescriptions": {
      "title": "Search text to match against document titles. Supports fuzzy matching. Required.",
      "archived": "When true, find archived documents. When false, find non-archived documents.",
      "created_by_me": "When true, find documents created by the current user. When false, find documents NOT created by current user.",
      "followed_by_me": "When true, find documents that the current user is following. When false, find documents NOT followed.",
      "page_size": "The number of search results to include in a page. Minimum of 1 and maximum of 250.",
      "next": "The next page token."
    }
  },
  "searchEpics": {
    "accessPath": [
      "searchEpics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search/epics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "page_size",
      "detail",
      "next",
      "entity_types"
    ],
    "description": "Search Epics",
    "parameterDescriptions": {
      "query": "See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators)",
      "page_size": "The number of search results to include in a page. Minimum of 1 and maximum of 250.",
      "detail": "The amount of detail included in each result item.\n   \"full\" will include all descriptions and comments and more fields on\n   related items such as pull requests, branches and tasks.\n   \"slim\" omits larger fulltext fields such as descriptions and comments\n   and only references related items by id.\n   The default is \"full\".",
      "next": "The next page token.",
      "entity_types": "A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story."
    }
  },
  "searchIterations": {
    "accessPath": [
      "searchIterations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search/iterations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "page_size",
      "detail",
      "next",
      "entity_types"
    ],
    "description": "Search Iterations",
    "parameterDescriptions": {
      "query": "See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators)",
      "page_size": "The number of search results to include in a page. Minimum of 1 and maximum of 250.",
      "detail": "The amount of detail included in each result item.\n   \"full\" will include all descriptions and comments and more fields on\n   related items such as pull requests, branches and tasks.\n   \"slim\" omits larger fulltext fields such as descriptions and comments\n   and only references related items by id.\n   The default is \"full\".",
      "next": "The next page token.",
      "entity_types": "A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story."
    }
  },
  "searchMilestones": {
    "accessPath": [
      "searchMilestones"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search/milestones",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "page_size",
      "detail",
      "next",
      "entity_types"
    ],
    "description": "Search Milestones",
    "parameterDescriptions": {
      "query": "See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators)",
      "page_size": "The number of search results to include in a page. Minimum of 1 and maximum of 250.",
      "detail": "The amount of detail included in each result item.\n   \"full\" will include all descriptions and comments and more fields on\n   related items such as pull requests, branches and tasks.\n   \"slim\" omits larger fulltext fields such as descriptions and comments\n   and only references related items by id.\n   The default is \"full\".",
      "next": "The next page token.",
      "entity_types": "A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story."
    }
  },
  "searchObjectives": {
    "accessPath": [
      "searchObjectives"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search/objectives",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "page_size",
      "detail",
      "next",
      "entity_types"
    ],
    "description": "Search Objectives",
    "parameterDescriptions": {
      "query": "See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators)",
      "page_size": "The number of search results to include in a page. Minimum of 1 and maximum of 250.",
      "detail": "The amount of detail included in each result item.\n   \"full\" will include all descriptions and comments and more fields on\n   related items such as pull requests, branches and tasks.\n   \"slim\" omits larger fulltext fields such as descriptions and comments\n   and only references related items by id.\n   The default is \"full\".",
      "next": "The next page token.",
      "entity_types": "A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story."
    }
  },
  "searchStories": {
    "accessPath": [
      "searchStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "page_size",
      "detail",
      "next",
      "entity_types"
    ],
    "description": "Search Stories",
    "parameterDescriptions": {
      "query": "See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators)",
      "page_size": "The number of search results to include in a page. Minimum of 1 and maximum of 250.",
      "detail": "The amount of detail included in each result item.\n   \"full\" will include all descriptions and comments and more fields on\n   related items such as pull requests, branches and tasks.\n   \"slim\" omits larger fulltext fields such as descriptions and comments\n   and only references related items by id.\n   The default is \"full\".",
      "next": "The next page token.",
      "entity_types": "A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story."
    }
  },
  "createStory": {
    "accessPath": [
      "createStory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "archived",
      "story_links",
      "labels",
      "story_type",
      "custom_fields",
      "move_to",
      "file_ids",
      "source_task_id",
      "completed_at_override",
      "name",
      "comments",
      "epic_id",
      "story_template_id",
      "external_links",
      "sub_tasks",
      "requested_by_id",
      "iteration_id",
      "tasks",
      "started_at_override",
      "group_id",
      "workflow_state_id",
      "updated_at",
      "follower_ids",
      "owner_ids",
      "external_id",
      "parent_story_id",
      "estimate",
      "project_id",
      "linked_file_ids",
      "deadline",
      "created_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Story"
  },
  "createMultipleStories": {
    "accessPath": [
      "createMultipleStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "stories"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/stories/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Multiple Stories"
  },
  "updateMultipleStories": {
    "accessPath": [
      "updateMultipleStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "archived",
      "story_ids",
      "story_type",
      "move_to",
      "follower_ids_add",
      "epic_id",
      "external_links",
      "follower_ids_remove",
      "requested_by_id",
      "iteration_id",
      "custom_fields_remove",
      "labels_add",
      "group_id",
      "workflow_state_id",
      "before_id",
      "estimate",
      "after_id",
      "owner_ids_remove",
      "custom_fields_add",
      "project_id",
      "labels_remove",
      "deadline",
      "owner_ids_add"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/stories/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Multiple Stories"
  },
  "deleteMultipleStories": {
    "accessPath": [
      "deleteMultipleStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "story_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/stories/bulk",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Multiple Stories"
  },
  "createStoryFromTemplate": {
    "accessPath": [
      "createStoryFromTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "archived",
      "story_links",
      "labels",
      "external_links_add",
      "story_type",
      "custom_fields",
      "move_to",
      "file_ids",
      "source_task_id",
      "completed_at_override",
      "name",
      "file_ids_add",
      "file_ids_remove",
      "comments",
      "follower_ids_add",
      "epic_id",
      "story_template_id",
      "external_links",
      "follower_ids_remove",
      "sub_tasks",
      "linked_file_ids_remove",
      "requested_by_id",
      "iteration_id",
      "custom_fields_remove",
      "tasks",
      "started_at_override",
      "labels_add",
      "group_id",
      "workflow_state_id",
      "updated_at",
      "follower_ids",
      "owner_ids",
      "external_id",
      "parent_story_id",
      "estimate",
      "owner_ids_remove",
      "custom_fields_add",
      "project_id",
      "linked_file_ids_add",
      "linked_file_ids",
      "labels_remove",
      "deadline",
      "owner_ids_add",
      "created_at",
      "external_links_remove"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/stories/from-template",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Story From Template"
  },
  "queryStories": {
    "accessPath": [
      "queryStories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "archived",
      "owner_id",
      "story_type",
      "epic_ids",
      "project_ids",
      "updated_at_end",
      "completed_at_end",
      "workflow_state_types",
      "deadline_end",
      "created_at_start",
      "epic_id",
      "label_name",
      "requested_by_id",
      "iteration_id",
      "label_ids",
      "group_id",
      "workflow_state_id",
      "iteration_ids",
      "created_at_end",
      "deadline_start",
      "group_ids",
      "owner_ids",
      "external_id",
      "includes_description",
      "estimate",
      "project_id",
      "completed_at_start",
      "updated_at_start"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/stories/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query Stories"
  },
  "getStory": {
    "accessPath": [
      "getStory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/stories/{story-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Story",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story."
    }
  },
  "updateStory": {
    "accessPath": [
      "updateStory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "archived",
      "labels",
      "pull_request_ids",
      "story_type",
      "custom_fields",
      "move_to",
      "file_ids",
      "completed_at_override",
      "name",
      "epic_id",
      "external_links",
      "branch_ids",
      "commit_ids",
      "sub_tasks",
      "requested_by_id",
      "iteration_id",
      "started_at_override",
      "group_id",
      "workflow_state_id",
      "follower_ids",
      "owner_ids",
      "parent_story_id",
      "before_id",
      "estimate",
      "after_id",
      "project_id",
      "linked_file_ids",
      "deadline"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/stories/{story-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Story",
    "parameterDescriptions": {
      "story-public-id": "The unique identifier of this story."
    }
  },
  "deleteStory": {
    "accessPath": [
      "deleteStory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/stories/{story-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Story",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story."
    }
  },
  "listStoryComment": {
    "accessPath": [
      "listStoryComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/stories/{story-public-id}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Story Comment",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story that the Comment is in."
    }
  },
  "createStoryComment": {
    "accessPath": [
      "createStoryComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "text",
      "author_id",
      "created_at",
      "updated_at",
      "external_id",
      "parent_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/stories/{story-public-id}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Story Comment",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story that the Comment is in."
    }
  },
  "getStoryComment": {
    "accessPath": [
      "getStoryComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/stories/{story-public-id}/comments/{comment-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Story Comment",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story that the Comment is in.",
      "comment-public-id": "The ID of the Comment."
    }
  },
  "updateStoryComment": {
    "accessPath": [
      "updateStoryComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/stories/{story-public-id}/comments/{comment-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Story Comment",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story that the Comment is in.",
      "comment-public-id": "The ID of the Comment"
    }
  },
  "deleteStoryComment": {
    "accessPath": [
      "deleteStoryComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/stories/{story-public-id}/comments/{comment-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Story Comment",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story that the Comment is in.",
      "comment-public-id": "The ID of the Comment."
    }
  },
  "createStoryReaction": {
    "accessPath": [
      "createStoryReaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "emoji"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/stories/{story-public-id}/comments/{comment-public-id}/reactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Story Reaction",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story that the Comment is in.",
      "comment-public-id": "The ID of the Comment."
    }
  },
  "deleteStoryReaction": {
    "accessPath": [
      "deleteStoryReaction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "emoji"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/stories/{story-public-id}/comments/{comment-public-id}/reactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Story Reaction",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story that the Comment is in.",
      "comment-public-id": "The ID of the Comment."
    }
  },
  "unlinkCommentThreadFromSlack": {
    "accessPath": [
      "unlinkCommentThreadFromSlack"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/stories/{story-public-id}/comments/{comment-public-id}/unlink-from-slack",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "comment-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unlink Comment thread from Slack",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story to unlink.",
      "comment-public-id": "The ID of the Comment to unlink."
    }
  },
  "storyHistory": {
    "accessPath": [
      "storyHistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/stories/{story-public-id}/history",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Story History",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story."
    }
  },
  "listStorySubTasks": {
    "accessPath": [
      "listStorySubTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/stories/{story-public-id}/sub-tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Story Sub tasks",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story."
    }
  },
  "createTask": {
    "accessPath": [
      "createTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "complete",
      "owner_ids",
      "external_id",
      "created_at",
      "updated_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/stories/{story-public-id}/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Task",
    "parameterDescriptions": {
      "story-public-id": "The ID of the Story that the Task will be in."
    }
  },
  "getTask": {
    "accessPath": [
      "getTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/stories/{story-public-id}/tasks/{task-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "task-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Task",
    "parameterDescriptions": {
      "story-public-id": "The unique ID of the Story this Task is associated with.",
      "task-public-id": "The unique ID of the Task."
    }
  },
  "updateTask": {
    "accessPath": [
      "updateTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "owner_ids",
      "complete",
      "before_id",
      "after_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/stories/{story-public-id}/tasks/{task-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "task-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Task",
    "parameterDescriptions": {
      "story-public-id": "The unique identifier of the parent Story.",
      "task-public-id": "The unique identifier of the Task you wish to update."
    }
  },
  "deleteTask": {
    "accessPath": [
      "deleteTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/stories/{story-public-id}/tasks/{task-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-public-id",
      "task-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Task",
    "parameterDescriptions": {
      "story-public-id": "The unique ID of the Story this Task is associated with.",
      "task-public-id": "The unique ID of the Task."
    }
  },
  "createStoryLink": {
    "accessPath": [
      "createStoryLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "verb",
      "subject_id",
      "object_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v3/story-links",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Story Link"
  },
  "getStoryLink": {
    "accessPath": [
      "getStoryLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/story-links/{story-link-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-link-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Story Link",
    "parameterDescriptions": {
      "story-link-public-id": "The unique ID of the Story Link."
    }
  },
  "updateStoryLink": {
    "accessPath": [
      "updateStoryLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "verb",
      "subject_id",
      "object_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/v3/story-links/{story-link-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-link-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Story Link",
    "parameterDescriptions": {
      "story-link-public-id": "The unique ID of the Story Link."
    }
  },
  "deleteStoryLink": {
    "accessPath": [
      "deleteStoryLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/v3/story-links/{story-link-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story-link-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Story Link",
    "parameterDescriptions": {
      "story-link-public-id": "The unique ID of the Story Link."
    }
  },
  "listWorkflows": {
    "accessPath": [
      "listWorkflows"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/workflows",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Workflows"
  },
  "getWorkflow": {
    "accessPath": [
      "getWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/workflows/{workflow-public-id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workflow-public-id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Workflow",
    "parameterDescriptions": {
      "workflow-public-id": "The ID of the Workflow."
    }
  }
} satisfies ToolRuntimeMetadataMap;
