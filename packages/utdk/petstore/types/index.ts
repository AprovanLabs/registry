import type { ApiResponse, Category, Order, Pet, Tag, User } from "./schemas.js";

export type PetstoreClient = {
  /**
   * Add a new pet to the store.
   */
  addPet: (input: {
    id?: number;
    name: string;
    category?: Category;
    photoUrls: (string)[];
    tags?: (Tag)[];
    /** pet status in the store */
    status?: "available" | "pending" | "sold";
  }) => Promise<Pet>;

  /**
   * Update an existing pet by Id.
   */
  updatePet: (input: {
    id?: number;
    name: string;
    category?: Category;
    photoUrls: (string)[];
    tags?: (Tag)[];
    /** pet status in the store */
    status?: "available" | "pending" | "sold";
  }) => Promise<Pet>;

  /**
   * Multiple status values can be provided with comma separated strings.
   */
  findPetsByStatus: (input: {
    /** Status values that need to be considered for filter */
    status: "available" | "pending" | "sold";
  }) => Promise<(Pet)[]>;

  /**
   * Multiple tags can be provided with comma separated strings. Use tag1, tag2, tag3 for testing.
   */
  findPetsByTags: (input: {
    /** Tags to filter by */
    tags: (string)[];
  }) => Promise<(Pet)[]>;

  /**
   * Returns a single pet.
   */
  getPetById: (input: {
    /** ID of pet to return */
    petId: number;
  }) => Promise<Pet>;

  /**
   * Updates a pet resource based on the form data.
   */
  updatePetWithForm: (input: {
    /** ID of pet that needs to be updated */
    petId: number;
    /** Name of pet that needs to be updated */
    name?: string;
    /** Status of pet that needs to be updated */
    status?: string;
  }) => Promise<Pet>;

  /**
   * Delete a pet.
   */
  deletePet: (input: {
    /** Pet id to delete */
    petId: number;
    api_key?: string;
  }, options?: { headers?: { api_key?: string } }) => Promise<undefined>;

  /**
   * Upload image of the pet.
   */
  uploadFile: (input: {
    body?: string;
    /** ID of pet to update */
    petId: number;
    /** Additional Metadata */
    additionalMetadata?: string;
  }) => Promise<ApiResponse>;

  /**
   * Returns a map of status codes to quantities.
   */
  getInventory: () => Promise<{ [key: string]: number | undefined }>;

  /**
   * Place a new order in the store.
   */
  placeOrder: (input: {
    id?: number;
    petId?: number;
    quantity?: number;
    shipDate?: string;
    /** Order Status */
    status?: "placed" | "approved" | "delivered";
    complete?: boolean;
  }) => Promise<Order>;

  /**
   * For valid response try integer IDs with value <= 5 or > 10. Other values will generate exceptions.
   */
  getOrderById: (input: {
    /** ID of order that needs to be fetched */
    orderId: number;
  }) => Promise<Order>;

  /**
   * For valid response try integer IDs with value < 1000. Anything above 1000 or non-integers will generate API errors.
   */
  deleteOrder: (input: {
    /** ID of the order that needs to be deleted */
    orderId: number;
  }) => Promise<undefined>;

  /**
   * This can only be done by the logged in user.
   */
  createUser: (input: {
    id?: number;
    username?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    phone?: string;
    /** User Status */
    userStatus?: number;
  }) => Promise<User>;

  /**
   * Creates list of users with given input array.
   */
  createUsersWithListInput: (input: {
    body?: (User)[];
  }) => Promise<User>;

  /**
   * Log into the system.
   */
  loginUser: (input: {
    /** The user name for login */
    username?: string;
    /** The password for login in clear text */
    password?: string;
  }) => Promise<string>;

  /**
   * Log user out of the system.
   */
  logoutUser: () => Promise<undefined>;

  /**
   * Get user detail based on username.
   */
  getUserByName: (input: {
    /** The name that needs to be fetched. Use user1 for testing */
    username: string;
  }) => Promise<User>;

  /**
   * This can only be done by the logged in user.
   */
  updateUser: (input: {
    id?: number;
    username?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    phone?: string;
    /** User Status */
    userStatus?: number;
    /** name that need to be deleted */
    pathUsername: string;
  }, options?: { params: { username: string } }) => Promise<undefined>;

  /**
   * This can only be done by the logged in user.
   */
  deleteUser: (input: {
    /** The name that needs to be deleted */
    username: string;
  }) => Promise<undefined>;
};

export * from "./schemas.js";
