export type PosStringOrNumber = "top" | "bottom" | number;

export type Action = {
  id?: TrelloId;
  idMemberCreator?: TrelloId;
  data?: { text?: string; card?: { id?: TrelloId; name?: string; idShort?: number; shortLink?: string }; board?: { id?: TrelloId; name?: string; shortLink?: string }; list?: { id?: TrelloId; name?: string } };
  type?: string;
  date?: string;
  limits?: { reactions?: { perAction?: { status?: string; disableAt?: number; warnAt?: number }; uniquePerAction?: { status?: string; disableAt?: number; warnAt?: number } } };
  display?: { translationKey?: string; entities?: { contextOn?: { type?: string; translationKey?: string; hideIfContext?: boolean; idContext?: TrelloId }; card?: { type?: string; hideIfContext?: boolean; id?: TrelloId; shortLink?: string; text?: string }; comment?: { type?: string; text?: string }; memberCreator?: { type?: string; id?: TrelloId; username?: string; text?: string } } };
  memberCreator?: { id?: TrelloId; activityBlocked?: boolean; avatarHash?: string; avatarUrl?: string; fullName?: string; idMemberReferrer?: TrelloId; initials?: string; username?: string };
};

export type AttachmentFields = "id" | "bytes" | "date" | "edgeColor" | "idMember" | "isUpload" | "mimeType" | "name" | "previews" | "url" | "pos";

export type Attachment = {
  id?: TrelloId;
  bytes?: string | null;
  date?: string;
  edgeColor?: Color;
  idMember?: TrelloId;
  isUpload?: boolean;
  mimeType?: string;
  name?: string;
  previews?: (string)[];
  url?: string;
  pos?: number;
};

export type BoardFields = "id" | "name" | "desc" | "descData" | "closed" | "idMemberCreator" | "idOrganization" | "pinned" | "url" | "shortUrl" | "prefs" | "labelNames" | "starred" | "limits" | "memberships" | "enterpriseOwned";

export type Board = {
  id: TrelloId;
  /** The name of the board. */
  name?: string;
  desc?: string;
  descData?: string;
  closed?: boolean;
  idMemberCreator?: TrelloId;
  idOrganization?: TrelloId;
  pinned?: boolean;
  url?: string;
  shortUrl?: string;
  prefs?: Prefs;
  labelNames?: { green?: string; yellow?: string; orange?: string; red?: string; purple?: string; blue?: string; sky?: string; lime?: string; pink?: string; black?: string };
  limits?: Limits;
  starred?: boolean;
  memberships?: string;
  shortLink?: string;
  subscribed?: boolean;
  powerUps?: string;
  dateLastActivity?: string;
  dateLastView?: string;
  idTags?: string;
  datePluginDisable?: string | null;
  creationMethod?: string | null;
  ixUpdate?: number;
  templateGallery?: string | null;
  enterpriseOwned?: boolean;
};

export type Checklist = {
  id?: TrelloId;
};

export type Card = {
  id?: TrelloId;
  address?: string | null;
  badges?: { attachmentsByType?: { trello?: { board?: number; card?: number } }; location?: boolean; votes?: number; viewingMemberVoted?: boolean; subscribed?: boolean; fogbugz?: string; checkItems?: number; checkItemsChecked?: number; comments?: number; attachments?: number; description?: boolean; due?: string | null; start?: string | null; dueComplete?: boolean };
  cardRole?: "separator" | "board" | "mirror" | "link" | null;
  checkItemStates?: (string)[];
  closed?: boolean;
  coordinates?: string | null;
  creationMethod?: string | null;
  dateLastActivity?: string;
  desc?: string;
  descData?: { emoji?: { [key: string]: unknown } };
  due?: string | null;
  dueReminder?: string | null;
  idBoard?: TrelloId;
  idChecklists?: (Checklist | TrelloId)[];
  idLabels?: (Label | TrelloId)[];
  idList?: TrelloId;
  idMembers?: (TrelloId)[];
  idMembersVoted?: (TrelloId)[];
  idShort?: number;
  idAttachmentCover?: TrelloId;
  labels?: (TrelloId)[];
  limits?: Limits;
  locationName?: string | null;
  manualCoverAttachment?: boolean;
  mirrorSourceId?: TrelloId;
  name?: string;
  pos?: number;
  shortLink?: string;
  shortUrl?: string;
  subscribed?: boolean;
  url?: string;
  cover?: { idAttachment?: TrelloId; color?: Color; idUploadedBackground?: boolean | null; size?: "normal"; brightness?: "light" | "dark"; isTemplate?: boolean };
};

/** The fields on a Card. */
export type CardFields = "id" | "address" | "badges" | "checkItemStates" | "closed" | "coordinates" | "creationMethod" | "dueComplete" | "dateLastActivity" | "desc" | "descData" | "due" | "dueReminder" | "idBoard" | "idChecklists" | "idLabels" | "idList" | "idMembers" | "idMembersVoted" | "idShort" | "idAttachmentCover" | "labels" | "limits" | "locationName" | "manualCoverAttachment" | "name" | "pos" | "shortLink" | "shortUrl" | "subscribed" | "url" | "cover" | "isTemplate";

export type TrelloId = string;

export type ViewFilter = "all" | "closed" | "none" | "open";

export type Color = "yellow" | "purple" | "blue" | "red" | "green" | "orange" | "black" | "sky" | "pink" | "lime" | null;

export type CardAging = "pirate" | "regular";

export type ImageDescriptor = {
  /** The width of the image. */
  width?: number;
  /** The height of the image. */
  height?: number;
  /** The URL of the image. */
  url?: string;
};

export type Label = {
  /** The ID of the label. */
  id?: TrelloId;
  /** The ID of the board the label is on. */
  idBoard?: TrelloId;
  /** The name displayed for the label. */
  name?: string | null;
  /** The color of the label. Null means no color and the label will not be shown on the front of Cards. */
  color?: Color;
};

export type TrelloList = {
  id?: TrelloId;
  /** The name of the list */
  name?: string;
  closed?: boolean;
  pos?: number;
  softLimit?: string;
  idBoard?: string;
  subscribed?: boolean;
  limits?: Limits;
};

export type LimitsObject = {
  status?: "ok" | "warning";
  disableAt?: number;
  warnAt?: number;
};

export type Limits = {
  attachments?: { perBoard?: LimitsObject };
};

export type MemberFields = "id";

export type Member = {
  id?: TrelloId;
  activityBlocked?: boolean;
  avatarHash?: string;
  avatarUrl?: string;
  bio?: string;
  bioData?: { emoji?: { [key: string]: unknown } };
  confirmed?: boolean;
  fullName?: string;
  idEnterprise?: TrelloId;
  idEnterprisesDeactivated?: (string)[];
  idMemberReferrer?: TrelloId;
  idPremOrgsAdmin?: (TrelloId)[];
  initials?: string;
  memberType?: "normal" | "ghost";
  /** Profile data with restricted visibility. These fields are visible only to members of the same organization. The values here (full name, for example) may differ from the values at the top level of the response.  */
  nonPublic?: { fullName?: string; initials?: string; avatarUrl?: string; avatarHash?: string };
  /** Whether the response contains non-public profile data for the member */
  nonPublicAvailable?: boolean;
  products?: (number)[];
  url?: string;
  username?: string;
  status?: "disconnected";
  aaEmail?: string | null;
  aaEnrolledDate?: string | null;
  aaId?: string | null;
  avatarSource?: "gravatar" | "upload";
  email?: string;
  gravatarHash?: string;
  idBoards?: (TrelloId)[];
  idOrganizations?: (TrelloId)[];
  idEnterprisesAdmin?: (TrelloId)[];
  limits?: LimitsObject;
  loginTypes?: ("password" | "saml")[];
  marketingOptIn?: { optedIn?: boolean; date?: string };
  messagesDismissed?: { name?: string; count?: string; lastDismissed?: string; _id?: TrelloId };
  oneTimeMessagesDismissed?: (string)[];
  prefs?: MemberPrefs;
  trophies?: (string)[];
  uploadedAvatarHash?: string;
  uploadedAvatarUrl?: string;
  premiumFeatures?: (string)[];
  isAaMastered?: boolean;
  ixUpdate?: number;
  idBoardsPinned?: (TrelloId)[] | null;
};

export type MemberPrefs = {
  timezoneInfo?: { offsetCurrent?: number; timezoneCurrent?: string; offsetNext?: number; dateNext?: string; timezoneNext?: string };
  privacy?: { fullName?: "public" | "private" | "collaborator"; avatar?: "public" | "private" | "collaborator" };
  sendSummaries?: boolean;
  minutesBetweenSummaries?: number;
  minutesBeforeDeadlineToNotify?: number;
  colorBlind?: boolean;
  locale?: string;
  timezone?: string;
  twoFactor?: { enabled?: boolean; needsNewBackups?: boolean };
};

export type Memberships = {
  id?: TrelloId;
};

export type NotificationFields = "id" | "unread" | "type" | "date" | "dateRead" | "data" | "card" | "board" | "idMemberCreator" | "idAction" | "reactions";

export type Notification = {
  id?: string;
  unread?: boolean;
  type?: "cardDueSoon";
  date?: string;
  dateRead?: string;
  data?: string;
  card?: Card;
  board?: Board;
  idMemberCreator?: TrelloId;
  idAction?: TrelloId;
  reactions?: unknown[];
};

export type OrganizationFields = "id" | "name";

export type Organization = {
  id?: TrelloId;
  name?: string;
  displayName?: string;
  dateLastActivity?: string;
  prefs?: OrganizationPrefs;
  idEnterprise?: TrelloId;
  offering?: string;
  url?: string;
  idBoards?: (TrelloId)[];
  memberships?: (TrelloId)[];
  premiumFeatures?: (string)[];
};

export type OrganizationPrefs = {
  boardVisibilityRestrict?: { [key: string]: unknown };
  boardDeleteRestrict?: { [key: string]: unknown };
  attachmentRestrictions?: ("computer" | "trello" | "google-drive" | "box" | "onedrive" | "link")[];
  permissionLevel?: "org" | "private" | "public" | "enterprise" | "domain";
};

export type Prefs = {
  permissionLevel?: "org" | "board";
  hideVotes?: boolean;
  voting?: "disabled" | "enabled";
  comments?: string;
  invitations?: "admins" | "members";
  selfJoin?: boolean;
  cardCovers?: boolean;
  isTemplate?: boolean;
  cardAging?: CardAging;
  calendarFeedEnabled?: boolean;
  background?: TrelloId;
  backgroundImage?: string;
  backgroundImageScaled?: (ImageDescriptor)[];
  backgroundTile?: boolean;
  backgroundBrightness?: string;
  backgroundBottomColor?: string;
  backgroundTopColor?: string;
  canBePublic?: boolean;
  canBeEnterprise?: boolean;
  canBeOrg?: boolean;
  canBePrivate?: boolean;
  canInvite?: boolean;
};

export type Webhook = {
  id?: TrelloId;
  description?: string;
  idModel?: TrelloId;
  callbackURL?: string;
  active?: boolean;
  consecutiveFailures?: number;
  firstConsecutiveFailDate?: string | null;
};
