import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "actions/get": {
    "accessPath": [
      "actions",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/actions/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "display",
      "entities",
      "fields",
      "member",
      "member_fields",
      "memberCreator",
      "memberCreator_fields"
    ],
    "description": "Get an Action",
    "parameterDescriptions": {
      "id": "The ID of the Action",
      "fields": "`all` or a comma-separated list of action [fields](/cloud/trello/guides/rest-api/object-definitions/#action-object)",
      "member_fields": "`all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "memberCreator": "Whether to include the member object for the creator of the action",
      "memberCreator_fields": "`all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)"
    }
  },
  "boards/listMemberships": {
    "accessPath": [
      "boards",
      "listMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/boards/{id}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter",
      "activity",
      "orgMemberType",
      "member",
      "member_fields"
    ],
    "encodings": {
      "query:member_fields": {
        "explode": false
      }
    },
    "description": "Get Memberships of a Board",
    "parameterDescriptions": {
      "id": "The ID of the board",
      "filter": "One of `admins`, `all`, `none`, `normal`",
      "activity": "Works for premium organizations only.",
      "orgMemberType": "Shows the type of member to the org the user is. For instance, an org admin will have a `orgMemberType` of `admin`.",
      "member": "Determines whether to include a [nested member object](/cloud/trello/guides/rest-api/nested-resources/).",
      "member_fields": "Fields to show if `member=true`. Valid values: [nested member resource fields](/cloud/trello/guides/rest-api/nested-resources/)."
    }
  },
  "boards/get": {
    "accessPath": [
      "boards",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/boards/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "actions",
      "boardStars",
      "cards",
      "card_pluginData",
      "checklists",
      "customFields",
      "fields",
      "labels",
      "lists",
      "members",
      "memberships",
      "pluginData",
      "organization",
      "organization_pluginData",
      "myPrefs",
      "tags"
    ],
    "description": "Get a Board",
    "parameterDescriptions": {
      "actions": "This is a nested resource. Read more about actions as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).",
      "boardStars": "Valid values are one of: `mine` or `none`.",
      "cards": "This is a nested resource. Read more about cards as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).",
      "card_pluginData": "Use with the `cards` param to include card pluginData with the response",
      "checklists": "This is a nested resource. Read more about checklists as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).",
      "customFields": "This is a nested resource. Read more about custom fields as nested resources [here](#custom-fields-nested-resource).",
      "fields": "The fields of the board to be included in the response. Valid values: all or a comma-separated list of: closed, dateLastActivity, dateLastView, desc, descData, idMemberCreator, idOrganization, invitations, invited, labelNames, memberships, name, pinned, powerUps, prefs, shortLink, shortUrl, starred, subscribed, url",
      "labels": "This is a nested resource. Read more about labels as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).",
      "lists": "This is a nested resource. Read more about lists as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).",
      "members": "This is a nested resource. Read more about members as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).",
      "memberships": "This is a nested resource. Read more about memberships as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).",
      "pluginData": "Determines whether the pluginData for this board should be returned. Valid values: true or false.",
      "organization": "This is a nested resource. Read more about organizations as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/).",
      "organization_pluginData": "Use with the `organization` param to include organization pluginData with the response",
      "tags": "Also known as collections, tags, refer to the collection(s) that a Board belongs to."
    }
  },
  "boards/replace": {
    "accessPath": [
      "boards",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/boards/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "desc",
      "closed",
      "subscribed",
      "idOrganization",
      "prefs/permissionLevel",
      "prefs/selfJoin",
      "prefs/cardCovers",
      "prefs/hideVotes",
      "prefs/invitations",
      "prefs/voting",
      "prefs/comments",
      "prefs/background",
      "prefs/cardAging",
      "prefs/calendarFeedEnabled"
    ],
    "encodings": {
      "query:subscribed": {
        "explode": false
      }
    },
    "description": "Update a Board",
    "parameterDescriptions": {
      "name": "The new name for the board. 1 to 16384 characters long.",
      "desc": "A new description for the board, 0 to 16384 characters long",
      "closed": "Whether the board is closed",
      "subscribed": "Whether the acting user is subscribed to the board",
      "idOrganization": "The id of the Workspace the board should be moved to",
      "prefs/permissionLevel": "One of: org, private, public",
      "prefs/selfJoin": "Whether Workspace members can join the board themselves",
      "prefs/cardCovers": "Whether card covers should be displayed on this board",
      "prefs/hideVotes": "Determines whether the Voting Power-Up should hide who voted on cards or not.",
      "prefs/invitations": "Who can invite people to this board. One of: admins, members",
      "prefs/voting": "Who can vote on this board. One of disabled, members, observers, org, public",
      "prefs/comments": "Who can comment on cards on this board. One of: disabled, members, observers, org, public",
      "prefs/background": "The id of a custom background or one of: blue, orange, green, red, purple, pink, lime, sky, grey",
      "prefs/cardAging": "One of: pirate, regular",
      "prefs/calendarFeedEnabled": "Determines whether the calendar feed is enabled or not."
    }
  },
  "boards/delete": {
    "accessPath": [
      "boards",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/boards/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Board",
    "parameterDescriptions": {
      "id": "The id of the board to delete"
    }
  },
  "boards/listActions": {
    "accessPath": [
      "boards",
      "listActions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/boards/{boardId}/actions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "boardId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields",
      "filter",
      "format",
      "idModels",
      "limit",
      "member",
      "member_fields",
      "memberCreator",
      "memberCreator_fields",
      "page",
      "reactions",
      "before",
      "since"
    ],
    "description": "Get Actions of a Board",
    "parameterDescriptions": {
      "fields": "The fields to be returned for the Actions. [See Action fields here](/cloud/trello/guides/rest-api/object-definitions/#action-object).",
      "filter": "A comma-separated list of [action types](/cloud/trello/guides/rest-api/action-types/).",
      "format": "The format of the returned Actions. Either list or count.",
      "idModels": "A comma-separated list of idModels. Only actions related to these models will be returned.",
      "limit": "The limit of the number of responses, between 0 and 1000.",
      "member": "Whether to return the member object for each action.",
      "member_fields": "The fields of the [member](/cloud/trello/guides/rest-api/object-definitions/#member-object) to return.",
      "memberCreator": "Whether to return the memberCreator object for each action.",
      "memberCreator_fields": "The fields of the [member](/cloud/trello/guides/rest-api/object-definitions/#member-object) creator to return",
      "page": "The page of results for actions.",
      "reactions": "Whether to show reactions on comments or not.",
      "before": "A date string in the form of YYYY-MM-DDThh:mm:ssZ or a mongo object ID. Only objects created before this date will be returned.",
      "since": "A date string in the form of YYYY-MM-DDThh:mm:ssZ or a mongo object ID. Only objects created since this date will be returned."
    }
  },
  "boards/listChecklists": {
    "accessPath": [
      "boards",
      "listChecklists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/boards/{id}/checklists",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Checklists on a Board",
    "parameterDescriptions": {
      "id": "The ID of the board"
    }
  },
  "boards/listCards": {
    "accessPath": [
      "boards",
      "listCards"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/boards/{id}/cards",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Cards on a Board"
  },
  "boards/listLabels": {
    "accessPath": [
      "boards",
      "listLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/boards/{id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields",
      "limit"
    ],
    "description": "Get Labels on a Board",
    "parameterDescriptions": {
      "id": "The ID of the Board.",
      "fields": "The fields to be returned for the Labels.",
      "limit": "The number of Labels to be returned."
    }
  },
  "boards/createLabels": {
    "accessPath": [
      "boards",
      "createLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/boards/{id}/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "color"
    ],
    "description": "Create a Label on a Board",
    "parameterDescriptions": {
      "id": "The id of the board to update",
      "name": "The name of the label to be created. 1 to 16384 characters long.",
      "color": "Sets the color of the new label. Valid values are a label color or `null`."
    }
  },
  "boards/listLists": {
    "accessPath": [
      "boards",
      "listLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/boards/{id}/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cards",
      "card_fields",
      "filter",
      "fields"
    ],
    "description": "Get Lists on a Board",
    "parameterDescriptions": {
      "id": "The ID of the board",
      "cards": "Filter to apply to Cards.",
      "card_fields": "`all` or a comma-separated list of card [fields](/cloud/trello/guides/rest-api/object-definitions/#card-object)",
      "filter": "Filter to apply to Lists",
      "fields": "`all` or a comma-separated list of list [fields](/cloud/trello/guides/rest-api/object-definitions/)"
    }
  },
  "boards/createLists": {
    "accessPath": [
      "boards",
      "createLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/boards/{id}/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "pos"
    ],
    "description": "Create a List on a Board",
    "parameterDescriptions": {
      "id": "The ID of the board",
      "name": "The name of the list to be created. 1 to 16384 characters long.",
      "pos": "Determines the position of the list. Valid values: `top`, `bottom`, or a positive number."
    }
  },
  "boards/listMembers": {
    "accessPath": [
      "boards",
      "listMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/boards/{id}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the Members of a Board",
    "parameterDescriptions": {
      "id": "The ID of the board"
    }
  },
  "boards/setMembers": {
    "accessPath": [
      "boards",
      "setMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "fullName"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/boards/{id}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "email",
      "type"
    ],
    "description": "Invite Member to Board via email",
    "parameterDescriptions": {
      "id": "The ID of the board",
      "email": "The email address of a user to add as a member of the board.",
      "type": "Valid values: admin, normal, observer. Determines what type of member the user being added should be of the board."
    }
  },
  "cards/create": {
    "accessPath": [
      "cards",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/cards",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "desc",
      "pos",
      "due",
      "start",
      "dueComplete",
      "idList",
      "idMembers",
      "idLabels",
      "urlSource",
      "fileSource",
      "mimeType",
      "idCardSource",
      "keepFromSource",
      "address",
      "locationName",
      "coordinates",
      "cardRole"
    ],
    "encodings": {
      "query:keepFromSource": {
        "explode": false
      }
    },
    "description": "Create a new Card",
    "parameterDescriptions": {
      "name": "The name for the card",
      "desc": "The description for the card",
      "pos": "The position of the new card. `top`, `bottom`, or a positive float",
      "due": "A due date for the card",
      "start": "The start date of a card, or `null`",
      "dueComplete": "Whether the status of the card is complete",
      "idList": "The ID of the list the card should be created in",
      "idMembers": "Comma-separated list of member IDs to add to the card",
      "idLabels": "Comma-separated list of label IDs to add to the card",
      "urlSource": "A URL starting with `http://` or `https://`. The URL will be attached to the card upon creation.",
      "mimeType": "The mimeType of the attachment. Max length 256",
      "idCardSource": "The ID of a card to copy into the new card",
      "keepFromSource": "If using `idCardSource` you can specify which properties to copy over. `all` or comma-separated list of: `attachments,checklists,customFields,comments,due,start,labels,members,start,stickers`",
      "address": "For use with/by the Map View",
      "locationName": "For use with/by the Map View",
      "coordinates": "For use with/by the Map View. Should take the form latitude,longitude",
      "cardRole": "For displaying cards in different ways based on the card name. Board cards must have a name that is a link to a Trello board. Mirror cards must have a name that is a link to a Trello card."
    }
  },
  "cards/get": {
    "accessPath": [
      "cards",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields",
      "actions",
      "attachments",
      "attachment_fields",
      "members",
      "member_fields",
      "membersVoted",
      "memberVoted_fields",
      "checkItemStates",
      "checklists",
      "checklist_fields",
      "board",
      "board_fields",
      "list",
      "pluginData",
      "stickers",
      "sticker_fields",
      "customFieldItems"
    ],
    "description": "Get a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "fields": "`all` or a comma-separated list of [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `badges, checkItemStates, closed, dateLastActivity, desc, descData, due, start, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl, url`",
      "actions": "See the [Actions Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#actions-nested-resource)",
      "attachments": "`true`, `false`, or `cover`",
      "attachment_fields": "`all` or a comma-separated list of attachment [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "members": "Whether to return member objects for members on the card",
      "member_fields": "`all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `avatarHash, fullName, initials, username`",
      "membersVoted": "Whether to return member objects for members who voted on the card",
      "memberVoted_fields": "`all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `avatarHash, fullName, initials, username`",
      "checklists": "Whether to return the checklists on the card. `all` or `none`",
      "checklist_fields": "`all` or a comma-separated list of `idBoard,idCard,name,pos`",
      "board": "Whether to return the board object the card is on",
      "board_fields": "`all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/#board-object). **Defaults**: `name, desc, descData, closed, idOrganization, pinned, url, prefs`",
      "list": "See the [Lists Nested Resource](/cloud/trello/guides/rest-api/nested-resources/)",
      "pluginData": "Whether to include pluginData on the card with the response",
      "stickers": "Whether to include sticker models with the response",
      "sticker_fields": "`all` or a comma-separated list of sticker [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "customFieldItems": "Whether to include the customFieldItems"
    }
  },
  "cards/replace": {
    "accessPath": [
      "cards",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/cards/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "desc",
      "closed",
      "idMembers",
      "idAttachmentCover",
      "idList",
      "idLabels",
      "idBoard",
      "pos",
      "due",
      "start",
      "dueComplete",
      "subscribed",
      "address",
      "locationName",
      "coordinates",
      "cover"
    ],
    "encodings": {
      "query:idMembers": {
        "explode": false
      },
      "query:idLabels": {
        "explode": false
      }
    },
    "description": "Update a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "name": "The new name for the card",
      "desc": "The new description for the card",
      "closed": "Whether the card should be archived (closed: true)",
      "idMembers": "Comma-separated list of member IDs",
      "idAttachmentCover": "The ID of the image attachment the card should use as its cover, or null for none",
      "idList": "The ID of the list the card should be in",
      "idLabels": "Comma-separated list of label IDs",
      "idBoard": "The ID of the board the card should be on",
      "pos": "The position of the card in its list. `top`, `bottom`, or a positive float",
      "due": "When the card is due, or `null`",
      "start": "The start date of a card, or `null`",
      "dueComplete": "Whether the status of the card is complete",
      "subscribed": "Whether the member is should be subscribed to the card",
      "address": "For use with/by the Map View",
      "locationName": "For use with/by the Map View",
      "coordinates": "For use with/by the Map View. Should be latitude,longitude",
      "cover": "Updates the card's cover\n | Option | Values | About |\n |--------|--------|-------|\n | color | `pink`, `yellow`, `lime`, `blue`, `black`, `orange`, `red`, `purple`, `sky`, `green` | Makes the cover a solid color . |\n | brightness | `dark`, `light` | Determines whether the text on the cover should be dark or light.\n | url | An unsplash URL: https://images.unsplash.com | Used if making an image the cover. Only Unsplash URLs work.\n | idAttachment | ID of an attachment on the card | Used if setting an attached image as the cover. |\n | size | `normal`, `full` | Determines whether to show the card name on the cover, or below it. |\n \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a `color` and an `idAttachment` at the same time. \n \n On the brightness options, setting it to light will make the text on the card cover dark:\n ![](/cloud/trello/images/rest/cards/cover-brightness-dark.png)\n \n And vice versa, setting it to dark will make the text on the card cover light: \n ![](/cloud/trello/images/rest/cards/cover-brightness-light.png) "
    }
  },
  "cards/delete": {
    "accessPath": [
      "cards",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/cards/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card"
    }
  },
  "cards/listActions": {
    "accessPath": [
      "cards",
      "listActions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}/actions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter",
      "page"
    ],
    "description": "Get Actions on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "filter": "A comma-separated list of [action types](https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/).",
      "page": "The page of results for actions. Each page of results has 50 actions."
    }
  },
  "cards/listAttachments": {
    "accessPath": [
      "cards",
      "listAttachments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields",
      "filter"
    ],
    "description": "Get Attachments on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "fields": "`all` or a comma-separated list of attachment [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "filter": "Use `cover` to restrict to just the cover attachment"
    }
  },
  "cards/createAttachments": {
    "accessPath": [
      "cards",
      "createAttachments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/cards/{id}/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "file",
      "mimeType",
      "url",
      "setCover"
    ],
    "description": "Create Attachment On Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "name": "The name of the attachment. Max length 256.",
      "file": "The file to attach, as multipart/form-data",
      "mimeType": "The mimeType of the attachment. Max length 256",
      "url": "A URL to attach. Must start with `http://` or `https://`",
      "setCover": "Determines whether to use the new attachment as a cover for the Card."
    }
  },
  "cards/getAttachments": {
    "accessPath": [
      "cards",
      "getAttachments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}/attachments/{idAttachment}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "idAttachment"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "encodings": {
      "query:fields": {
        "explode": false
      }
    },
    "description": "Get an Attachment on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "idAttachment": "The ID of the Attachment",
      "fields": "The Attachment fields to be included in the response."
    }
  },
  "cards/deleteAttachments": {
    "accessPath": [
      "cards",
      "deleteAttachments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/cards/{id}/attachments/{idAttachment}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "idAttachment"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an Attachment on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "idAttachment": "The ID of the attachment to delete"
    }
  },
  "cards/listBoard": {
    "accessPath": [
      "cards",
      "listBoard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}/board",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "description": "Get the Board the Card is on",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "fields": "`all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/#board-object)"
    }
  },
  "cards/listChecklists": {
    "accessPath": [
      "cards",
      "listChecklists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}/checklists",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "checkItems",
      "checkItem_fields",
      "filter",
      "fields"
    ],
    "encodings": {
      "query:checkItem_fields": {
        "explode": false
      },
      "query:fields": {
        "explode": false
      }
    },
    "description": "Get Checklists on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "checkItems": "`all` or `none`",
      "checkItem_fields": "`all` or a comma-separated list of: `name,nameData,pos,state,type,due,dueReminder,idMember`",
      "filter": "`all` or `none`",
      "fields": "`all` or a comma-separated list of: `idBoard,idCard,name,pos`"
    }
  },
  "cards/createChecklists": {
    "accessPath": [
      "cards",
      "createChecklists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/cards/{id}/checklists",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "idChecklistSource",
      "pos"
    ],
    "description": "Create Checklist on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "name": "The name of the checklist",
      "idChecklistSource": "The ID of a source checklist to copy into the new one",
      "pos": "The position of the checklist on the card. One of: `top`, `bottom`, or a positive number."
    }
  },
  "cards/getCheckItem": {
    "accessPath": [
      "cards",
      "getCheckItem"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}/checkItem/{idCheckItem}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "idCheckItem"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "description": "Get checkItem on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "idCheckItem": "The ID of the checkitem",
      "fields": "`all` or a comma-separated list of `name,nameData,pos,state,type,due,dueReminder,idMember`"
    }
  },
  "cards/replaceCheckItem": {
    "accessPath": [
      "cards",
      "replaceCheckItem"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/cards/{id}/checkItem/{idCheckItem}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "idCheckItem"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "state",
      "idChecklist",
      "pos",
      "due",
      "dueReminder",
      "idMember"
    ],
    "description": "Update a checkItem on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "idCheckItem": "The ID of the checkitem",
      "name": "The new name for the checklist item",
      "state": "One of: `complete`, `incomplete`",
      "idChecklist": "The ID of the checklist this item is in",
      "pos": "`top`, `bottom`, or a positive float",
      "due": "A due date for the checkitem",
      "dueReminder": "A dueReminder for the due date on the checkitem",
      "idMember": "The ID of the member to remove from the card"
    }
  },
  "cards/deleteCheckItem": {
    "accessPath": [
      "cards",
      "deleteCheckItem"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/cards/{id}/checkItem/{idCheckItem}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "idCheckItem"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete checkItem on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "idCheckItem": "The ID of the checkitem"
    }
  },
  "cards/listList": {
    "accessPath": [
      "cards",
      "listList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "description": "Get the List of a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "fields": "`all` or a comma-separated list of list [fields](/cloud/trello/guides/rest-api/object-definitions/)"
    }
  },
  "cards/listMembers": {
    "accessPath": [
      "cards",
      "listMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/cards/{id}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "description": "Get the Members of a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "fields": "`all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)"
    }
  },
  "cards/createActionsComments": {
    "accessPath": [
      "cards",
      "createActionsComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/cards/{id}/actions/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "text"
    ],
    "description": "Add a new comment to a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "text": "The comment"
    }
  },
  "cards/createIdLabels": {
    "accessPath": [
      "cards",
      "createIdLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/cards/{id}/idLabels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "value"
    ],
    "description": "Add a Label to a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "value": "The ID of the label to add"
    }
  },
  "cards/createIdMembers": {
    "accessPath": [
      "cards",
      "createIdMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/cards/{id}/idMembers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "value"
    ],
    "description": "Add a Member to a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "value": "The ID of the Member to add to the card"
    }
  },
  "cards/deleteIdLabels": {
    "accessPath": [
      "cards",
      "deleteIdLabels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/cards/{id}/idLabels/{idLabel}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "idLabel"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a Label from a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "idLabel": "The ID of the label to remove"
    }
  },
  "cards/deleteIdMembers": {
    "accessPath": [
      "cards",
      "deleteIdMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/cards/{id}/idMembers/{idMember}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "idMember"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a Member from a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "idMember": "The ID of the member to remove from the card"
    }
  },
  "cards/deleteChecklists": {
    "accessPath": [
      "cards",
      "deleteChecklists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/cards/{id}/checklists/{idChecklist}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "idChecklist"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Checklist on a Card",
    "parameterDescriptions": {
      "id": "The ID of the Card",
      "idChecklist": "The ID of the checklist to delete"
    }
  },
  "checklists/create": {
    "accessPath": [
      "checklists",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/checklists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "idCard",
      "name",
      "pos",
      "idChecklistSource"
    ],
    "description": "Create a Checklist",
    "parameterDescriptions": {
      "idCard": "The ID of the Card that the checklist should be added to.",
      "name": "The name of the checklist. Should be a string of length 1 to 16384.",
      "pos": "The position of the checklist on the card. One of: `top`, `bottom`, or a positive number.",
      "idChecklistSource": "The ID of a checklist to copy into the new checklist."
    }
  },
  "checklists/get": {
    "accessPath": [
      "checklists",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/checklists/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cards",
      "checkItems",
      "checkItem_fields",
      "fields"
    ],
    "description": "Get a Checklist",
    "parameterDescriptions": {
      "id": "ID of a checklist.",
      "cards": "Valid values: `all`, `closed`, `none`, `open`, `visible`. Cards is a nested resource. The additional query params available are documented at [Cards Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#cards-nested-resource).",
      "checkItems": "The check items on the list to return. One of: `all`, `none`.",
      "checkItem_fields": "The fields on the checkItem to return if checkItems are being returned. `all` or a comma-separated list of: `name`, `nameData`, `pos`, `state`, `type`, `due`, `dueReminder`, `idMember`",
      "fields": "`all` or a comma-separated list of checklist [fields](/cloud/trello/guides/rest-api/object-definitions/)"
    }
  },
  "checklists/replace": {
    "accessPath": [
      "checklists",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/checklists/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "pos"
    ],
    "description": "Update a Checklist",
    "parameterDescriptions": {
      "id": "ID of a checklist.",
      "name": "Name of the new checklist being created. Should be length of 1 to 16384.",
      "pos": "Determines the position of the checklist on the card. One of: `top`, `bottom`, or a positive number."
    }
  },
  "checklists/delete": {
    "accessPath": [
      "checklists",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/checklists/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Checklist",
    "parameterDescriptions": {
      "id": "ID of a checklist."
    }
  },
  "labels/get": {
    "accessPath": [
      "labels",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/labels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "description": "Get a Label",
    "parameterDescriptions": {
      "id": "The ID of the Label",
      "fields": "all or a comma-separated list of [fields](/cloud/trello/guides/rest-api/object-definitions/)"
    }
  },
  "labels/replace": {
    "accessPath": [
      "labels",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/labels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "color"
    ],
    "description": "Update a Label",
    "parameterDescriptions": {
      "id": "The ID of the Label",
      "name": "The new name for the label",
      "color": "The new color for the label. See: [fields](/cloud/trello/guides/rest-api/object-definitions/) for color options"
    }
  },
  "labels/delete": {
    "accessPath": [
      "labels",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/labels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Label",
    "parameterDescriptions": {
      "id": "The ID of the Label"
    }
  },
  "labels/create": {
    "accessPath": [
      "labels",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/labels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "color",
      "idBoard"
    ],
    "description": "Create a Label",
    "parameterDescriptions": {
      "name": "Name for the label",
      "color": "The color for the label.",
      "idBoard": "The ID of the Board to create the Label on."
    }
  },
  "lists/get": {
    "accessPath": [
      "lists",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/lists/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "encodings": {
      "query:fields": {
        "explode": false
      }
    },
    "description": "Get a List",
    "parameterDescriptions": {
      "id": "The ID of the list",
      "fields": "`all` or a comma separated list of List field names."
    }
  },
  "lists/replace": {
    "accessPath": [
      "lists",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/lists/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "closed",
      "idBoard",
      "pos",
      "subscribed"
    ],
    "encodings": {
      "query:idBoard": {
        "explode": false
      }
    },
    "description": "Update a List",
    "parameterDescriptions": {
      "id": "The ID of the list",
      "name": "New name for the list",
      "closed": "Whether the list should be closed (archived)",
      "idBoard": "ID of a board the list should be moved to",
      "pos": "New position for the list: `top`, `bottom`, or a positive floating point number",
      "subscribed": "Whether the active member is subscribed to this list"
    }
  },
  "lists/create": {
    "accessPath": [
      "lists",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/1/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "idBoard",
      "idListSource",
      "pos"
    ],
    "description": "Create a new List",
    "parameterDescriptions": {
      "name": "Name for the list",
      "idBoard": "The long ID of the board the list should be created on",
      "idListSource": "ID of the List to copy into the new List",
      "pos": "Position of the list. `top`, `bottom`, or a positive floating point number"
    }
  },
  "lists/listActions": {
    "accessPath": [
      "lists",
      "listActions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/lists/{id}/actions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter"
    ],
    "description": "Get Actions for a List",
    "parameterDescriptions": {
      "id": "The ID of the list",
      "filter": "A comma-separated list of [action types](https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/)."
    }
  },
  "lists/listCards": {
    "accessPath": [
      "lists",
      "listCards"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/lists/{id}/cards",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Cards in a List",
    "parameterDescriptions": {
      "id": "The ID of the list"
    }
  },
  "members/get": {
    "accessPath": [
      "members",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/members/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "actions",
      "boards",
      "boardBackgrounds",
      "boardsInvited",
      "boardsInvited_fields",
      "boardStars",
      "cards",
      "customBoardBackgrounds",
      "customEmoji",
      "customStickers",
      "fields",
      "notifications",
      "organizations",
      "organization_fields",
      "organization_paid_account",
      "organizationsInvited",
      "organizationsInvited_fields",
      "paid_account",
      "savedSearches",
      "tokens"
    ],
    "encodings": {
      "query:boardsInvited_fields": {
        "explode": false
      }
    },
    "description": "Get a Member",
    "parameterDescriptions": {
      "id": "The ID or username of the member",
      "actions": "See the [Actions Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#actions-nested-resource)",
      "boards": "See the [Boards Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#boards-nested-resource)",
      "boardBackgrounds": "One of: `all`, `custom`, `default`, `none`, `premium`",
      "boardsInvited": "`all` or a comma-separated list of: closed, members, open, organization, pinned, public, starred, unpinned",
      "boardsInvited_fields": "`all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "boardStars": "Whether to return the boardStars or not",
      "cards": "See the [Cards Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#cards-nested-resource) for additional options",
      "customBoardBackgrounds": "`all` or `none`",
      "customEmoji": "`all` or `none`",
      "customStickers": "`all` or `none`",
      "fields": "`all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "notifications": "See the [Notifications Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#notifications-nested-resource)",
      "organizations": "One of: `all`, `members`, `none`, `public`",
      "organization_fields": "`all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "organization_paid_account": "Whether or not to include paid account information in the returned workspace object",
      "organizationsInvited": "One of: `all`, `members`, `none`, `public`",
      "organizationsInvited_fields": "`all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "paid_account": "Whether or not to include paid account information in the returned member object",
      "tokens": "`all` or `none`"
    }
  },
  "members/replace": {
    "accessPath": [
      "members",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/members/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fullName",
      "initials",
      "username",
      "bio",
      "avatarSource",
      "prefs/colorBlind",
      "prefs/locale",
      "prefs/minutesBetweenSummaries"
    ],
    "description": "Update a Member",
    "parameterDescriptions": {
      "id": "The ID or username of the member",
      "fullName": "New name for the member. Cannot begin or end with a space.",
      "initials": "New initials for the member. 1-4 characters long.",
      "username": "New username for the member. At least 3 characters long, only lowercase letters, underscores, and numbers. Must be unique.",
      "avatarSource": "One of: `gravatar`, `none`, `upload`",
      "prefs/minutesBetweenSummaries": "`-1` for disabled, `1`, or `60`"
    }
  },
  "members/listBoards": {
    "accessPath": [
      "members",
      "listBoards"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/members/{id}/boards",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter",
      "fields",
      "lists",
      "organization",
      "organization_fields"
    ],
    "encodings": {
      "query:organization_fields": {
        "explode": false
      }
    },
    "description": "Get Boards that Member belongs to",
    "parameterDescriptions": {
      "id": "The ID or username of the member",
      "filter": "`all` or a comma-separated list of: `closed`, `members`, `open`, `organization`, `public`, `starred`",
      "fields": "`all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "lists": "Which lists to include with the boards. One of: `all`, `closed`, `none`, `open`",
      "organization": "Whether to include the Organization object with the Boards",
      "organization_fields": "`all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)"
    }
  },
  "members/listCards": {
    "accessPath": [
      "members",
      "listCards"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/members/{id}/cards",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter"
    ],
    "description": "Get Cards the Member is on",
    "parameterDescriptions": {
      "id": "The ID or username of the member",
      "filter": "One of: `all`, `closed`, `complete`, `incomplete`, `none`, `open`, `visible`"
    }
  },
  "notifications/get": {
    "accessPath": [
      "notifications",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/notifications/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "board",
      "board_fields",
      "card",
      "card_fields",
      "display",
      "entities",
      "fields",
      "list",
      "member",
      "member_fields",
      "memberCreator",
      "memberCreator_fields",
      "organization",
      "organization_fields"
    ],
    "encodings": {
      "query:board_fields": {
        "explode": false
      },
      "query:card_fields": {
        "explode": false
      },
      "query:fields": {
        "explode": false
      },
      "query:member_fields": {
        "explode": false
      }
    },
    "description": "Get a Notification",
    "parameterDescriptions": {
      "id": "The ID of the notification",
      "board": "Whether to include the board object",
      "board_fields": "`all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "card": "Whether to include the card object",
      "card_fields": "`all` or a comma-separated list of card [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "display": "Whether to include the display object with the results",
      "entities": "Whether to include the entities object with the results",
      "fields": "`all` or a comma-separated list of notification [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "list": "Whether to include the list object",
      "member": "Whether to include the member object",
      "member_fields": "`all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "memberCreator": "Whether to include the member object of the creator",
      "memberCreator_fields": "`all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/)",
      "organization": "Whether to include the organization object",
      "organization_fields": "`all` or a comma-separated list of organization [fields](/cloud/trello/guides/rest-api/object-definitions/)"
    }
  },
  "notifications/replace": {
    "accessPath": [
      "notifications",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/notifications/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "unread"
    ],
    "description": "Update a Notification's read status",
    "parameterDescriptions": {
      "id": "The ID of the notification",
      "unread": "Whether the notification should be marked as read or not"
    }
  },
  "search/list": {
    "accessPath": [
      "search",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "idBoards",
      "idOrganizations",
      "idCards",
      "modelTypes",
      "board_fields",
      "boards_limit",
      "board_organization",
      "card_fields",
      "cards_limit",
      "cards_page",
      "card_board",
      "card_list",
      "card_members",
      "card_stickers",
      "card_attachments",
      "organization_fields",
      "organizations_limit",
      "member_fields",
      "members_limit",
      "partial"
    ],
    "encodings": {
      "query:idBoards": {
        "explode": false
      },
      "query:idOrganizations": {
        "explode": false
      },
      "query:idCards": {
        "explode": false
      },
      "query:board_fields": {
        "explode": false
      },
      "query:card_fields": {
        "explode": false
      },
      "query:cards_limit": {
        "explode": false
      }
    },
    "description": "Search Trello",
    "parameterDescriptions": {
      "query": "The search query with a length of 1 to 16384 characters",
      "idBoards": "`mine` or a comma-separated list of Board IDs",
      "idOrganizations": "A comma-separated list of Organization IDs",
      "idCards": "A comma-separated list of Card IDs",
      "modelTypes": "What type or types of Trello objects you want to search. all or a comma-separated list of: `actions`, `boards`, `cards`, `members`, `organizations`",
      "board_fields": "all or a comma-separated list of: `closed`, `dateLastActivity`, `dateLastView`, `desc`, `descData`, `idOrganization`, `invitations`, `invited`, `labelNames`, `memberships`, `name`, `pinned`, `powerUps`, `prefs`, `shortLink`, `shortUrl`, `starred`, `subscribed`, `url`",
      "boards_limit": "The maximum number of boards returned. Maximum: 1000",
      "board_organization": "Whether to include the parent organization with board results",
      "card_fields": "all or a comma-separated list of: `badges`, `checkItemStates`, `closed`, `dateLastActivity`, `desc`, `descData`, `due`, `idAttachmentCover`, `idBoard`, `idChecklists`, `idLabels`, `idList`, `idMembers`, `idMembersVoted`, `idShort`, `labels`, `manualCoverAttachment`, `name`, `pos`, `shortLink`, `shortUrl`, `subscribed`, `url`",
      "cards_limit": "The maximum number of cards to return. Maximum: 1000",
      "cards_page": "The page of results for cards. Maximum: 100",
      "card_board": "Whether to include the parent board with card results",
      "card_list": "Whether to include the parent list with card results",
      "card_members": "Whether to include member objects with card results",
      "card_stickers": "Whether to include sticker objects with card results",
      "card_attachments": "Whether to include attachment objects with card results. A boolean value (true or false) or cover for only card cover attachments.",
      "organization_fields": "all or a comma-separated list of billableMemberCount, desc, descData, displayName, idBoards, invitations, invited, logoHash, memberships, name, powerUps, prefs, premiumFeatures, products, url, website",
      "organizations_limit": "The maximum number of Workspaces to return. Maximum 1000",
      "member_fields": "all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url, username",
      "members_limit": "The maximum number of members to return. Maximum 1000",
      "partial": "By default, Trello searches for each word in your query against exactly matching words within Member content. Specifying partial to be true means that we will look for content that starts with any of the words in your query.  If you are looking for a Card titled \"My Development Status Report\", by default you would need to search for \"Development\". If you have partial enabled, you will be able to search for \"dev\" but not \"velopment\"."
    }
  },
  "webhooks/get": {
    "accessPath": [
      "webhooks",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/1/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a Webhook",
    "parameterDescriptions": {
      "id": "ID of the webhook to retrieve."
    }
  },
  "webhooks/replace": {
    "accessPath": [
      "webhooks",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/1/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "description",
      "callbackURL",
      "idModel",
      "active"
    ],
    "description": "Update a Webhook",
    "parameterDescriptions": {
      "id": "ID of the webhook to retrieve.",
      "description": "A string with a length from `0` to `16384`.",
      "callbackURL": "A valid URL that is reachable with a `HEAD` and `POST` request.",
      "idModel": "ID of the model to be monitored",
      "active": "Determines whether the webhook is active and sending `POST` requests."
    }
  },
  "webhooks/delete": {
    "accessPath": [
      "webhooks",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/1/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Webhook",
    "parameterDescriptions": {
      "id": "ID of the webhook to retrieve."
    }
  }
} satisfies ToolRuntimeMetadataMap;
