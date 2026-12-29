import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "get-self": {
    "accessPath": [
      "getSelf"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/users/me",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve your token's bot user",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "get-user": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a user",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "get-users": {
    "accessPath": [
      "getUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_cursor",
      "page_size"
    ],
    "description": "List all users",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "createPage": {
    "accessPath": [
      "createPage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parent",
      "custom_page",
      "properties",
      "icon",
      "cover",
      "content",
      "children",
      "markdown",
      "allow_async",
      "markdown_version",
      "template",
      "position",
      "notifications"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/pages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter_properties"
    ],
    "description": "Create a page",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-a-page": {
    "accessPath": [
      "retrieveAPage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/pages/{page_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "page_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter_properties"
    ],
    "description": "Retrieve a page",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "updatePage": {
    "accessPath": [
      "updatePage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "properties",
      "custom_page",
      "icon",
      "cover",
      "is_locked",
      "template",
      "erase_content",
      "notifications",
      "in_trash",
      "is_archived"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/pages/{page_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "page_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter_properties"
    ],
    "description": "Update page",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "move-page": {
    "accessPath": [
      "movePage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parent",
      "missing_properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/pages/{page_id}/move",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "page_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Move a page",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-a-page-property": {
    "accessPath": [
      "retrieveAPageProperty"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/pages/{page_id}/properties/{property_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "page_id",
      "property_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_cursor",
      "page_size"
    ],
    "description": "Retrieve a page property item",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-page-markdown": {
    "accessPath": [
      "retrievePageMarkdown"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/pages/{page_id}/markdown",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "page_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_transcript",
      "markdown_version"
    ],
    "description": "Retrieve a page as markdown",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-page-markdown": {
    "accessPath": [
      "updatePageMarkdown"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/pages/{page_id}/markdown",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "page_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a page's content as markdown",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-async-task": {
    "accessPath": [
      "retrieveAsyncTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/async_tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve an async task",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-a-block": {
    "accessPath": [
      "retrieveABlock"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/blocks/{block_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "block_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a block",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-a-block": {
    "accessPath": [
      "updateABlock"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/blocks/{block_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "block_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a block",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "delete-a-block": {
    "accessPath": [
      "deleteABlock"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/blocks/{block_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "block_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a block",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "listBlockChildren": {
    "accessPath": [
      "listBlockChildren"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/blocks/{block_id}/children",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "block_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_cursor",
      "page_size"
    ],
    "description": "Retrieve block children",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "appendBlockChildren": {
    "accessPath": [
      "appendBlockChildren"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "children",
      "position",
      "notifications"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/blocks/{block_id}/children",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "block_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Append block children",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-a-data-source": {
    "accessPath": [
      "retrieveADataSource"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/data_sources/{data_source_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "data_source_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a data source",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-a-data-source": {
    "accessPath": [
      "updateADataSource"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "icon",
      "properties",
      "in_trash",
      "parent"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/data_sources/{data_source_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "data_source_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a data source",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "queryDataSource": {
    "accessPath": [
      "queryDataSource"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sorts",
      "filter",
      "start_cursor",
      "page_size",
      "archive_status",
      "is_archived",
      "result_type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/data_sources/{data_source_id}/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "data_source_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter_properties"
    ],
    "description": "Query a data source",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "createDataSource": {
    "accessPath": [
      "createDataSource"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parent",
      "properties",
      "title",
      "icon"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/data_sources",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a data source",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "list-data-source-templates": {
    "accessPath": [
      "listDataSourceTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/data_sources/{data_source_id}/templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "data_source_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "start_cursor",
      "page_size"
    ],
    "description": "List templates in a data source",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-database": {
    "accessPath": [
      "retrieveDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/databases/{database_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "database_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a database",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-database": {
    "accessPath": [
      "updateDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parent",
      "title",
      "description",
      "is_inline",
      "icon",
      "cover",
      "in_trash",
      "is_locked",
      "show_data_source_title"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/databases/{database_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "database_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a database",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "create-database": {
    "accessPath": [
      "createDatabase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parent",
      "title",
      "description",
      "is_inline",
      "initial_data_source",
      "database_type",
      "icon",
      "cover",
      "show_data_source_title"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/databases",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a database",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "search": {
    "accessPath": [
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sort",
      "query",
      "start_cursor",
      "page_size",
      "filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter_properties"
    ],
    "description": "Search by title",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "list-comments": {
    "accessPath": [
      "listComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "block_id",
      "start_cursor",
      "page_size"
    ],
    "description": "List comments",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "create-a-comment": {
    "accessPath": [
      "createAComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a comment",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-comment": {
    "accessPath": [
      "retrieveComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a comment",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-a-comment": {
    "accessPath": [
      "updateAComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a comment",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "delete-a-comment": {
    "accessPath": [
      "deleteAComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a comment",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "list-file-uploads": {
    "accessPath": [
      "listFileUploads"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/file_uploads",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "start_cursor",
      "page_size"
    ],
    "description": "List file uploads",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "createFileUpload": {
    "accessPath": [
      "createFileUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "mode",
      "filename",
      "content_type",
      "number_of_parts",
      "external_url"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/file_uploads",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a file upload",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "upload-file": {
    "accessPath": [
      "uploadFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "part_number"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/file_uploads/{file_upload_id}/send",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_upload_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a file",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "complete-file-upload": {
    "accessPath": [
      "completeFileUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/file_uploads/{file_upload_id}/complete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_upload_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Complete a multi-part file upload",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-file-upload": {
    "accessPath": [
      "retrieveFileUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/file_uploads/{file_upload_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_upload_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a file upload",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "list-custom-emojis": {
    "accessPath": [
      "listCustomEmojis"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/custom_emojis",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_cursor",
      "page_size",
      "name"
    ],
    "description": "List custom emojis",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "get-custom-block-definition": {
    "accessPath": [
      "getCustomBlockDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/custom_block_definitions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get custom block definition",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-custom-block-definition": {
    "accessPath": [
      "updateCustomBlockDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data_sources",
      "pages",
      "is_public"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/custom_block_definitions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update custom block definition",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "list-views": {
    "accessPath": [
      "listViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "database_id",
      "data_source_id",
      "start_cursor",
      "page_size"
    ],
    "description": "List views",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "create-view": {
    "accessPath": [
      "createView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data_source_id",
      "name",
      "type",
      "database_id",
      "view_id",
      "filter",
      "sorts",
      "quick_filters",
      "create_database",
      "configuration",
      "position",
      "placement"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a view",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-a-view": {
    "accessPath": [
      "retrieveAView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a view",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-a-view": {
    "accessPath": [
      "updateAView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "filter",
      "sorts",
      "quick_filters",
      "configuration"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a view",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "delete-view": {
    "accessPath": [
      "deleteView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a view",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "create-view-query": {
    "accessPath": [
      "createViewQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "page_size"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/views/{view_id}/queries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a view query",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "get-view-query-results": {
    "accessPath": [
      "getViewQueryResults"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/views/{view_id}/queries/{query_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id",
      "query_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_cursor",
      "page_size"
    ],
    "description": "Get view query results",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "delete-view-query": {
    "accessPath": [
      "deleteViewQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/views/{view_id}/queries/{query_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "view_id",
      "query_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a view query",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "create-meeting-note": {
    "accessPath": [
      "createMeetingNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/blocks/meeting_notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a meeting note",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "query-meeting-notes": {
    "accessPath": [
      "queryMeetingNotes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter",
      "sort",
      "limit"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/blocks/meeting_notes/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query meeting notes",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "create-meeting-note-page": {
    "accessPath": [
      "createMeetingNotePage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parent",
      "title",
      "markdown",
      "calendar_event",
      "markdown_version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/meeting_notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a full-page meeting note",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-meeting-note-page": {
    "accessPath": [
      "updateMeetingNotePage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "calendar_event",
      "allow_other_meeting_notes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/meeting_notes/{meeting_note_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Link a full-page meeting note to a calendar event",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "query-agents": {
    "accessPath": [
      "queryAgents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "filter",
      "sorts",
      "start_cursor",
      "page_size",
      "verbose",
      "include_deleted"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/agents/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query agents",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "get-agent": {
    "accessPath": [
      "getAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/agents/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "verbose"
    ],
    "description": "Get agent",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-agent": {
    "accessPath": [
      "updateAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "status",
      "name",
      "description",
      "is_favorited",
      "model"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/agents/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update agent",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "delete-agent": {
    "accessPath": [
      "deleteAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/agents/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete agent",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "get-agent-insights": {
    "accessPath": [
      "getAgentInsights"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/agents/{agent_id}/insights",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_time",
      "end_time"
    ],
    "description": "Get agent insights",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-agent-credit-limit": {
    "accessPath": [
      "updateAgentCreditLimit"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "credit_limit"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/agents/{agent_id}/credit_limit",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update agent credit limit",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "agent-batch": {
    "accessPath": [
      "agentBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "operations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/agents/batch",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Apply many agent operations",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "list-skills-plugins": {
    "accessPath": [
      "listSkillsPlugins"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/ai/plugins",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "start_cursor"
    ],
    "description": "List skills plugins",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "get-plugin-directory": {
    "accessPath": [
      "getPluginDirectory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/ai/plugins/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a plugin directory",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "get-skill-directory": {
    "accessPath": [
      "getSkillDirectory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/ai/skills/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a skill directory",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "update-session": {
    "accessPath": [
      "updateSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/sessions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a session",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "retrieve-session": {
    "accessPath": [
      "retrieveSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "GET",
    "routeTemplate": "/v1/sessions/{session_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a session",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "query-sessions": {
    "accessPath": [
      "querySessions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "filter",
      "sorts",
      "start_cursor",
      "page_size"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/sessions/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query sessions",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "query-session-events": {
    "accessPath": [
      "querySessionEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter",
      "sorts",
      "start_cursor",
      "page_size"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/sessions/{session_id}/events/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query session events",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "cancel-session": {
    "accessPath": [
      "cancelSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "event_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/sessions/{session_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "session_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a session",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  },
  "upload-skill": {
    "accessPath": [
      "uploadSkill"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [
      "Notion-Version"
    ],
    "method": "POST",
    "routeTemplate": "/v1/ai/skills/{id}/upload",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a skill",
    "parameterDescriptions": {
      "Notion-Version": "The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`."
    }
  }
} satisfies ToolRuntimeMetadataMap;
