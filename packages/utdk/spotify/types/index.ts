import type { AlbumObject, ArtistObject, AudioAnalysisObject, AudioFeaturesObject, AudiobookObject, CategoryObject, ChapterObject, CurrentlyPlayingContextObject, CursorPagingPlayHistoryObject, CursorPagingSimplifiedArtistObject, DeviceObject, EpisodeObject, ImageObject, PagingArtistDiscographyAlbumObject, PagingArtistObject, PagingFeaturedPlaylistObject, PagingObject, PagingPlaylistObject, PagingPlaylistTrackObject, PagingSavedAlbumObject, PagingSavedEpisodeObject, PagingSavedShowObject, PagingSavedTrackObject, PagingSimplifiedAlbumObject, PagingSimplifiedAudiobookObject, PagingSimplifiedChapterObject, PagingSimplifiedEpisodeObject, PagingSimplifiedShowObject, PagingSimplifiedTrackObject, PagingTrackObject, PlaylistObject, PrivateUserObject, PublicUserObject, QueueObject, RecommendationsObject, ShowObject, SimplifiedShowObject, TrackObject } from "./schemas.js";

export type SpotifyClient = {
  /**
   * Get Spotify catalog information for a single album. 
   */
  getAnAlbum: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the album.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<AlbumObject>;

  /**
   * Get Spotify catalog information for multiple albums identified by their Spotify IDs. 
   */
  getMultipleAlbums: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.  */
    ids: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<{ albums: (AlbumObject)[] }>;

  /**
   * Get Spotify catalog information about an album’s tracks. Optional parameters can be used to limit the number of tracks returned. 
   */
  getAnAlbumsTracks: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the album.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingSimplifiedTrackObject>;

  /**
   * Get Spotify catalog information for a single artist identified by their unique Spotify ID. 
   */
  getAnArtist: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.  */
    id: string;
  }) => Promise<ArtistObject>;

  /**
   * Get Spotify catalog information for several artists based on their Spotify IDs. 
   */
  getMultipleArtists: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the artists. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<{ artists: (ArtistObject)[] }>;

  /**
   * Get Spotify catalog information about an artist's albums. 
   */
  getAnArtistsAlbums: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.  */
    id: string;
    /** A comma-separated list of keywords that will be used to filter the response. If not supplied, all album types will be returned. <br/> Valid values are:<br/>- `album`<br/>- `single`<br/>- `appears_on`<br/>- `compilation`<br/>For example: `include_groups=album,single`.  */
    include_groups?: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** The maximum number of items to return. Default: 5. Minimum: 1. Maximum: 10.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingArtistDiscographyAlbumObject>;

  /**
   * Get Spotify catalog information about an artist's top tracks by country. 
   */
  getAnArtistsTopTracks: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<{ tracks: (TrackObject)[] }>;

  /**
   * Get Spotify catalog information about artists similar to a given artist. Similarity is based on analysis of the Spotify community's listening history. 
   */
  getAnArtistsRelatedArtists: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.  */
    id: string;
  }) => Promise<{ artists: (ArtistObject)[] }>;

  /**
   * Get Spotify catalog information for a single show identified by its unique Spotify ID. 
   */
  getAShow: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the show.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<ShowObject>;

  /**
   * Get Spotify catalog information for several shows based on their Spotify IDs. 
   */
  getMultipleShows: (input: {
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<{ shows: (SimplifiedShowObject)[] }>;

  /**
   * Get Spotify catalog information about an show’s episodes. Optional parameters can be used to limit the number of episodes returned. 
   */
  getAShowsEpisodes: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the show.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingSimplifiedEpisodeObject>;

  /**
   * Get Spotify catalog information for a single episode identified by its unique Spotify ID. 
   */
  getAnEpisode: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the episode. */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<EpisodeObject>;

  /**
   * Get Spotify catalog information for several episodes based on their Spotify IDs. 
   */
  getMultipleEpisodes: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the episodes. Maximum: 50 IDs.  */
    ids: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<{ episodes: (EpisodeObject)[] }>;

  /**
   * Get Spotify catalog information for a single audiobook. Audiobooks are only available within the US, UK, Canada, Ireland, New Zealand and Australia markets. 
   */
  getAnAudiobook: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the audiobook.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<AudiobookObject>;

  /**
   * Get Spotify catalog information for several audiobooks identified by their Spotify IDs. Audiobooks are only available within the US, UK, Canada, Ireland, New Zealand and Australia markets. 
   */
  getMultipleAudiobooks: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.  */
    ids: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<{ audiobooks: (AudiobookObject)[] }>;

  /**
   * Get Spotify catalog information about an audiobook's chapters. Audiobooks are only available within the US, UK, Canada, Ireland, New Zealand and Australia markets. 
   */
  getAudiobookChapters: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the audiobook.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingSimplifiedChapterObject>;

  /**
   * Get a list of the audiobooks saved in the current Spotify user's 'Your Music' library. 
   */
  getUsersSavedAudiobooks: (input: {
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingSimplifiedAudiobookObject>;

  /**
   * Save one or more audiobooks to the current Spotify user's library.  **Note:** This endpoint is deprecated. Use [Save Items to Library](/documentation/web-api/reference/save-library-items) instead. 
   */
  saveAudiobooksUser: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<undefined>;

  /**
   * Remove one or more audiobooks from the Spotify user's library.  **Note:** This endpoint is deprecated. Use [Remove Items from Library](/documentation/web-api/reference/remove-library-items) instead. 
   */
  removeAudiobooksUser: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<undefined>;

  /**
   * Check if one or more audiobooks are already saved in the current Spotify user's library.  **Note:** This endpoint is deprecated. Use [Check User's Saved Items](/documentation/web-api/reference/check-library-contains) instead. 
   */
  checkUsersSavedAudiobooks: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<(boolean)[]>;

  /**
   * Get Spotify catalog information for a single audiobook chapter. Chapters are only available within the US, UK, Canada, Ireland, New Zealand and Australia markets. 
   */
  getAChapter: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the chapter.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<ChapterObject>;

  /**
   * Get Spotify catalog information for several audiobook chapters identified by their Spotify IDs. Chapters are only available within the US, UK, Canada, Ireland, New Zealand and Australia markets. 
   */
  getSeveralChapters: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU`. Maximum: 50 IDs.  */
    ids: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<{ chapters: (ChapterObject)[] }>;

  /**
   * Get Spotify catalog information for a single track identified by its unique Spotify ID. 
   */
  getTrack: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the track.  */
    id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<TrackObject>;

  /**
   * Get Spotify catalog information for multiple tracks based on their Spotify IDs. 
   */
  getSeveralTracks: (input: {
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<{ tracks: (TrackObject)[] }>;

  /**
   * Get Spotify catalog information about albums, artists, playlists, tracks, shows, episodes or audiobooks that match a keyword string. Audiobooks are only available within the US, UK, Canada, Ireland, New Zealand and Australia markets. 
   */
  search: (input: {
    /** Your search query.  You can narrow down your search using field filters. The available filters are `album`, `artist`, `track`, `year`, `upc`, `tag:hipster`, `tag:new`, `isrc`, and `genre`. Each field filter only applies to certain result types.  The `artist` and `year` filters can be used while searching albums, artists and tracks. You can filter on a single `year` or a range (e.g. 1955-1960).<br /> The `album` filter can be used while searching albums and tracks.<br /> The `genre` filter can be used while searching artists and tracks.<br /> The `isrc` and `track` filters can be used while searching tracks.<br /> The `upc`, `tag:new` and `tag:hipster` filters can only be used while searching albums. The `tag:new` filter will return albums released in the past two weeks and `tag:hipster` can be used to return only albums with the lowest 10% popularity.<br />  */
    q: string;
    /** A comma-separated list of item types to search across. Search results include hits from all the specified item types. For example: `q=abacab&type=album,track` returns both albums and tracks matching "abacab".  */
    type: ("album" | "artist" | "playlist" | "track" | "show" | "episode" | "audiobook")[];
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** The maximum number of results to return in each item type.  */
    limit?: number;
    /** The index of the first result to return. Use with limit to get the next page of search results.  */
    offset?: number;
    /** If `include_external=audio` is specified it signals that the client can play externally hosted audio content, and marks the content as playable in the response. By default externally hosted audio content is marked as unplayable in the response.  */
    include_external?: "audio";
  }) => Promise<{ tracks?: PagingTrackObject; artists?: PagingArtistObject; albums?: PagingSimplifiedAlbumObject; playlists?: PagingPlaylistObject; shows?: PagingSimplifiedShowObject; episodes?: PagingSimplifiedEpisodeObject; audiobooks?: PagingSimplifiedAudiobookObject }>;

  /**
   * Get detailed profile information about the current user (including the current user's username). 
   */
  getCurrentUsersProfile: () => Promise<PrivateUserObject>;

  /**
   * Get a playlist owned by a Spotify user. 
   */
  getPlaylist: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** Filters for the query: a comma-separated list of the fields to return. If omitted, all fields are returned. For example, to get just the playlist''s description and URI: `fields=description,uri`. A dot separator can be used to specify non-reoccurring fields, while parentheses can be used to specify reoccurring fields within objects. For example, to get just the added date and user ID of the adder: `fields=tracks.items(added_at,added_by.id)`. Use multiple parentheses to drill down into nested objects, for example: `fields=tracks.items(track(name,href,album(name,href)))`. Fields can be excluded by prefixing them with an exclamation mark, for example: `fields=tracks.items(track(name,href,album(!name,href)))`  */
    fields?: string;
    /** A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/> _**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/> In addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.  */
    additional_types?: string;
  }) => Promise<PlaylistObject>;

  /**
   * Change a playlist's name and public/private state. (The user must, of course, own the playlist.) 
   */
  changePlaylistDetails: (input: {
    /** The new name for the playlist, for example `"My New Playlist Title"`  */
    name?: string;
    /** The playlist's public/private status (if it should be added to the user's profile or not): `true` the playlist will be public, `false` the playlist will be private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)  */
    public?: boolean;
    /** If `true`, the playlist will become collaborative and other users will be able to modify the playlist in their Spotify client. <br/> _**Note**: You can only set `collaborative` to `true` on non-public playlists._  */
    collaborative?: boolean;
    /** Value for playlist description as displayed in Spotify Clients and in the Web API.  */
    description?: string;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    [key: string]: unknown;
  }) => Promise<undefined>;

  /**
   * **Deprecated:** Use [Get Playlist Items](/documentation/web-api/reference/get-playlists-items) instead.  Get full details of the items of a playlist owned by a Spotify user. 
   */
  getPlaylistsTracks: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** Filters for the query: a comma-separated list of the fields to return. If omitted, all fields are returned. For example, to get just the total number of items and the request limit:<br/>`fields=total,limit`<br/>A dot separator can be used to specify non-reoccurring fields, while parentheses can be used to specify reoccurring fields within objects. For example, to get just the added date and user ID of the adder:<br/>`fields=items(added_at,added_by.id)`<br/>Use multiple parentheses to drill down into nested objects, for example:<br/>`fields=items(track(name,href,album(name,href)))`<br/>Fields can be excluded by prefixing them with an exclamation mark, for example:<br/>`fields=items.track.album(!external_urls,images)`  */
    fields?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
    /** A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/> _**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/> In addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.  */
    additional_types?: string;
  }) => Promise<PagingPlaylistTrackObject>;

  /**
   * **Deprecated:** Use [Add Items to Playlist](/documentation/web-api/reference/add-items-to-playlist) instead.  Add one or more items to a user's playlist. 
   */
  addTracksToPlaylist: (input: {
    /** A JSON array of the [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to add. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M", "spotify:episode:512ojhOuo1ktJprKbVcKyQ"]}`<br/>A maximum of 100 items can be added in one request. _**Note**: if the `uris` parameter is present in the query string, any URIs listed here in the body will be ignored._  */
    uris?: (string)[];
    /** The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0` ; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they appear in the uris array. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M"], "position": 3}`  */
    position?: number;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    /** The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0`; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they are listed in the query string or request body.  */
    queryPosition?: number;
    /** A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to add, can be track or episode URIs. For example:<br/>`uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh, spotify:track:1301WleyT98MSxVHPZCA6M, spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be added in one request. <br/> _**Note**: it is likely that passing a large number of item URIs as a query parameter will exceed the maximum length of the request URI. When adding a large number of items, it is recommended to pass them in the request body, see below._  */
    queryUris?: string;
    [key: string]: unknown;
  }, options?: { query?: { position?: number; uris?: string } }) => Promise<{ snapshot_id?: string }>;

  /**
   * **Deprecated:** Use [Update Playlist Items](/documentation/web-api/reference/reorder-or-replace-playlists-items) instead.  Either reorder or replace items in a playlist depending on the request's parameters. To reorder items, include `range_start`, `insert_before`, `range_length` and `snapshot_id` in the request's body. To replace items, include `uris` as either a query parameter or in the request's body. Replacing items in a playlist will overwrite its existing items. This operation can be used for replacing or clearing items in a playlist. <br/> **Note**: Replace and reorder are mutually exclusive operations which share the same endpoint, but have different parameters. These operations can't be applied together in a single request. 
   */
  reorderOrReplacePlaylistsTracks: (input: {
    uris?: (string)[];
    /** The position of the first item to be reordered.  */
    range_start?: number;
    /** The position where the items should be inserted.<br/>To reorder the items to the end of the playlist, simply set _insert_before_ to the position after the last item.<br/>Examples:<br/>To reorder the first item to the last position in a playlist with 10 items, set _range_start_ to 0, and _insert_before_ to 10.<br/>To reorder the last item in a playlist with 10 items to the start of the playlist, set _range_start_ to 9, and _insert_before_ to 0.  */
    insert_before?: number;
    /** The amount of items to be reordered. Defaults to 1 if not set.<br/>The range of items to be reordered begins from the _range_start_ position, and includes the _range_length_ subsequent items.<br/>Example:<br/>To move the items at index 9-10 to the start of the playlist, _range_start_ is set to 9, and _range_length_ is set to 2.  */
    range_length?: number;
    /** The playlist's snapshot ID against which you want to make the changes.  */
    snapshot_id?: string;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    /** A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to set, can be track or episode URIs. For example: `uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M,spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be set in one request.  */
    queryUris?: string;
    [key: string]: unknown;
  }, options?: { query?: { uris?: string } }) => Promise<{ snapshot_id?: string }>;

  /**
   * **Deprecated:** Use [Remove Playlist Items](/documentation/web-api/reference/remove-items-playlist) instead.  Remove one or more items from a user's playlist. 
   */
  removeTracksPlaylist: (input: {
    /** An array of objects containing [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) of the tracks or episodes to remove. For example: `{ "tracks": [{ "uri": "spotify:track:4iV5W9uYEdYUVa79Axb7Rh" },{ "uri": "spotify:track:1301WleyT98MSxVHPZCA6M" }] }`. A maximum of 100 objects can be sent at once.  */
    tracks: ({ uri?: string })[];
    /** The playlist's snapshot ID against which you want to make the changes. The API will validate that the specified items exist and in the specified positions and make the changes, even if more recent changes have been made to the playlist.  */
    snapshot_id?: string;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
  }) => Promise<{ snapshot_id?: string }>;

  /**
   * Get full details of the items of a playlist owned by a Spotify user.  **Note**: This endpoint is only accessible for playlists owned by the current user or playlists the user is a collaborator of. A `403 Forbidden` status code will be returned if the user is neither the owner nor a collaborator of the playlist. 
   */
  getPlaylistsItems: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** Filters for the query: a comma-separated list of the fields to return. If omitted, all fields are returned. For example, to get just the total number of items and the request limit:<br/>`fields=total,limit`<br/>A dot separator can be used to specify non-reoccurring fields, while parentheses can be used to specify reoccurring fields within objects. For example, to get just the added date and user ID of the adder:<br/>`fields=items(added_at,added_by.id)`<br/>Use multiple parentheses to drill down into nested objects, for example:<br/>`fields=items(track(name,href,album(name,href)))`<br/>Fields can be excluded by prefixing them with an exclamation mark, for example:<br/>`fields=items.track.album(!external_urls,images)`  */
    fields?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
    /** A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/> _**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/> In addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.  */
    additional_types?: string;
  }) => Promise<PagingPlaylistTrackObject>;

  /**
   * Add one or more items to a user's playlist. 
   */
  addItemsToPlaylist: (input: {
    /** A JSON array of the [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to add. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M", "spotify:episode:512ojhOuo1ktJprKbVcKyQ"]}`<br/>A maximum of 100 items can be added in one request. _**Note**: if the `uris` parameter is present in the query string, any URIs listed here in the body will be ignored._  */
    uris?: (string)[];
    /** The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0` ; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they appear in the uris array. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M"], "position": 3}`  */
    position?: number;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    /** The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0`; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they are listed in the query string or request body.  */
    queryPosition?: number;
    /** A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to add, can be track or episode URIs. For example:<br/>`uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh, spotify:track:1301WleyT98MSxVHPZCA6M, spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be added in one request. <br/> _**Note**: it is likely that passing a large number of item URIs as a query parameter will exceed the maximum length of the request URI. When adding a large number of items, it is recommended to pass them in the request body, see below._  */
    queryUris?: string;
    [key: string]: unknown;
  }, options?: { query?: { position?: number; uris?: string } }) => Promise<{ snapshot_id?: string }>;

  /**
   * Either reorder or replace items in a playlist depending on the request's parameters. To reorder items, include `range_start`, `insert_before`, `range_length` and `snapshot_id` in the request's body. To replace items, include `uris` as either a query parameter or in the request's body. Replacing items in a playlist will overwrite its existing items. This operation can be used for replacing or clearing items in a playlist. <br/> **Note**: Replace and reorder are mutually exclusive operations which share the same endpoint, but have different parameters. These operations can't be applied together in a single request. 
   */
  reorderOrReplacePlaylistsItems: (input: {
    uris?: (string)[];
    /** The position of the first item to be reordered.  */
    range_start?: number;
    /** The position where the items should be inserted.<br/>To reorder the items to the end of the playlist, simply set _insert_before_ to the position after the last item.<br/>Examples:<br/>To reorder the first item to the last position in a playlist with 10 items, set _range_start_ to 0, and _insert_before_ to 10.<br/>To reorder the last item in a playlist with 10 items to the start of the playlist, set _range_start_ to 9, and _insert_before_ to 0.  */
    insert_before?: number;
    /** The amount of items to be reordered. Defaults to 1 if not set.<br/>The range of items to be reordered begins from the _range_start_ position, and includes the _range_length_ subsequent items.<br/>Example:<br/>To move the items at index 9-10 to the start of the playlist, _range_start_ is set to 9, and _range_length_ is set to 2.  */
    range_length?: number;
    /** The playlist's snapshot ID against which you want to make the changes.  */
    snapshot_id?: string;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    /** A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to set, can be track or episode URIs. For example: `uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M,spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be set in one request.  */
    queryUris?: string;
    [key: string]: unknown;
  }, options?: { query?: { uris?: string } }) => Promise<{ snapshot_id?: string }>;

  /**
   * Remove one or more items from a user's playlist. 
   */
  removeItemsPlaylist: (input: {
    /** An array of objects containing [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) of the tracks or episodes to remove. For example: `{ "items": [{ "uri": "spotify:track:4iV5W9uYEdYUVa79Axb7Rh" },{ "uri": "spotify:track:1301WleyT98MSxVHPZCA6M" }] }`. A maximum of 100 objects can be sent at once.  */
    items: ({ uri?: string })[];
    /** The playlist's snapshot ID against which you want to make the changes. The API will validate that the specified items exist and in the specified positions and make the changes, even if more recent changes have been made to the playlist.  */
    snapshot_id?: string;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
  }) => Promise<{ snapshot_id?: string }>;

  /**
   * Get a list of the playlists owned or followed by the current Spotify user. 
   */
  getAListOfCurrentUsersPlaylists: (input: {
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** 'The index of the first playlist to return. Default: 0 (the first object). Maximum offset: 100.000\. Use with `limit` to get the next set of playlists.'  */
    offset?: number;
  }) => Promise<PagingPlaylistObject>;

  /**
   * Create a playlist for the current Spotify user. (The playlist will be empty until you [add tracks](/documentation/web-api/reference/add-tracks-to-playlist).) Each user is generally limited to a maximum of 11000 playlists. 
   */
  createPlaylist: (input: {
    /** The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.  */
    name: string;
    /** Defaults to `true`. The playlist's public/private status (if it should be added to the user's profile or not): `true` the playlist will be public, `false` the playlist will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/web-api/concepts/scopes/#list-of-scopes). For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)  */
    public?: boolean;
    /** Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/web-api/concepts/scopes/#list-of-scopes)._  */
    collaborative?: boolean;
    /** value for playlist description as displayed in Spotify Clients and in the Web API.  */
    description?: string;
    [key: string]: unknown;
  }) => Promise<PlaylistObject>;

  /**
   * Add one or more items to the current user's library. Accepts Spotify URIs for tracks, albums, episodes, shows, audiobooks, users, and playlists. 
   */
  saveLibraryItems: (input: {
    /** A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 40 URIs.  Supported URI types: - `spotify:track:{id}` - `spotify:album:{id}` - `spotify:episode:{id}` - `spotify:show:{id}` - `spotify:audiobook:{id}` - `spotify:user:{id}` - `spotify:playlist:{id}`  */
    uris: string;
  }) => Promise<undefined>;

  /**
   * Remove one or more items from the current user's library. Accepts Spotify URIs for tracks, albums, episodes, shows, audiobooks, users, and playlists. 
   */
  removeLibraryItems: (input: {
    /** A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 40 URIs.  Supported URI types: - `spotify:track:{id}` - `spotify:album:{id}` - `spotify:episode:{id}` - `spotify:show:{id}` - `spotify:audiobook:{id}` - `spotify:user:{id}` - `spotify:playlist:{id}`  */
    uris: string;
  }) => Promise<undefined>;

  /**
   * Check if one or more items are already saved in the current user's library. Accepts Spotify URIs for tracks, albums, episodes, shows, audiobooks, artists, users, and playlists. 
   */
  checkLibraryContains: (input: {
    /** A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 40 URIs.  Supported URI types: - `spotify:track:{id}` - `spotify:album:{id}` - `spotify:episode:{id}` - `spotify:show:{id}` - `spotify:audiobook:{id}` - `spotify:artist:{id}` - `spotify:user:{id}` - `spotify:playlist:{id}`  */
    uris: string;
  }) => Promise<(boolean)[]>;

  /**
   * Get a list of the albums saved in the current Spotify user's 'Your Music' library. 
   */
  getUsersSavedAlbums: (input: {
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<PagingSavedAlbumObject>;

  /**
   * Save one or more albums to the current user's 'Your Music' library.  **Note:** This endpoint is deprecated. Use [Save Items to Library](/documentation/web-api/reference/save-library-items) instead. 
   */
  saveAlbumsUser: (input: {
    /** A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._  */
    ids?: (string)[];
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.  */
    queryIds: string;
    [key: string]: unknown;
  }, options?: { query: { ids: string } }) => Promise<undefined>;

  /**
   * Remove one or more albums from the current user's 'Your Music' library.  **Note:** This endpoint is deprecated. Use [Remove Items from Library](/documentation/web-api/reference/remove-library-items) instead. 
   */
  removeAlbumsUser: (input: {
    /** A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._  */
    ids?: (string)[];
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.  */
    queryIds: string;
    [key: string]: unknown;
  }, options?: { query: { ids: string } }) => Promise<undefined>;

  /**
   * Check if one or more albums is already saved in the current Spotify user's 'Your Music' library.  **Note:** This endpoint is deprecated. Use [Check User's Saved Items](/documentation/web-api/reference/check-library-contains) instead. 
   */
  checkUsersSavedAlbums: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.  */
    ids: string;
  }) => Promise<(boolean)[]>;

  /**
   * Get a list of the songs saved in the current Spotify user's 'Your Music' library. 
   */
  getUsersSavedTracks: (input: {
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingSavedTrackObject>;

  /**
   * Save one or more tracks to the current user's 'Your Music' library.  **Note:** This endpoint is deprecated. Use [Save Items to Library](/documentation/web-api/reference/save-library-items) instead. 
   */
  saveTracksUser: (input: {
    /** A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `timestamped_ids` is present in the body, any IDs listed in the query parameters (deprecated) or the `ids` field in the body will be ignored._  */
    ids?: (string)[];
    /** A JSON array of objects containing track IDs with their corresponding timestamps. Each object must include a track ID and an `added_at` timestamp. This allows you to specify when tracks were added to maintain a specific chronological order in the user's library.<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `timestamped_ids` is present in the body, any IDs listed in the query parameters (deprecated) or the `ids` field in the body will be ignored._  */
    timestamped_ids?: ({ id: string; added_at: string })[];
    [key: string]: unknown;
  }) => Promise<undefined>;

  /**
   * Remove one or more tracks from the current user's 'Your Music' library.  **Note:** This endpoint is deprecated. Use [Remove Items from Library](/documentation/web-api/reference/remove-library-items) instead. 
   */
  removeTracksUser: (input: {
    /** A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._  */
    ids?: (string)[];
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.  */
    queryIds: string;
    [key: string]: unknown;
  }, options?: { query: { ids: string } }) => Promise<undefined>;

  /**
   * Check if one or more tracks is already saved in the current Spotify user's 'Your Music' library.  **Note:** This endpoint is deprecated. Use [Check User's Saved Items](/documentation/web-api/reference/check-library-contains) instead. 
   */
  checkUsersSavedTracks: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<(boolean)[]>;

  /**
   * Get a list of the episodes saved in the current Spotify user's library. 
   */
  getUsersSavedEpisodes: (input: {
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingSavedEpisodeObject>;

  /**
   * Save one or more episodes to the current user's library.  **Note:** This endpoint is deprecated. Use [Save Items to Library](/documentation/web-api/reference/save-library-items) instead. 
   */
  saveEpisodesUser: (input: {
    /** A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). <br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._  */
    ids?: (string)[];
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 50 IDs.  */
    queryIds: string;
    [key: string]: unknown;
  }, options?: { query: { ids: string } }) => Promise<undefined>;

  /**
   * Remove one or more episodes from the current user's library.  **Note:** This endpoint is deprecated. Use [Remove Items from Library](/documentation/web-api/reference/remove-library-items) instead. 
   */
  removeEpisodesUser: (input: {
    /** A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). <br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._  */
    ids?: (string)[];
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.  */
    queryIds: string;
    [key: string]: unknown;
  }, options?: { query: { ids: string } }) => Promise<undefined>;

  /**
   * Check if one or more episodes is already saved in the current Spotify user's 'Your Episodes' library.  **Note:** This endpoint is deprecated. Use [Check User's Saved Items](/documentation/web-api/reference/check-library-contains) instead. 
   */
  checkUsersSavedEpisodes: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the episodes. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<(boolean)[]>;

  /**
   * Get a list of shows saved in the current Spotify user's library. Optional parameters can be used to limit the number of shows returned. 
   */
  getUsersSavedShows: (input: {
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingSavedShowObject>;

  /**
   * Save one or more shows to current Spotify user's library.  **Note:** This endpoint is deprecated. Use [Save Items to Library](/documentation/web-api/reference/save-library-items) instead. 
   */
  saveShowsUser: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<undefined>;

  /**
   * Delete one or more shows from current Spotify user's library.  **Note:** This endpoint is deprecated. Use [Remove Items from Library](/documentation/web-api/reference/remove-library-items) instead. 
   */
  removeShowsUser: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.  */
    ids: string;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
  }) => Promise<undefined>;

  /**
   * Check if one or more shows is already saved in the current Spotify user's library.  **Note:** This endpoint is deprecated. Use [Check User's Saved Items](/documentation/web-api/reference/check-library-contains) instead. 
   */
  checkUsersSavedShows: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.  */
    ids: string;
  }) => Promise<(boolean)[]>;

  /**
   * Get the current user's top artists or tracks based on calculated affinity. 
   */
  getUsersTopArtistsAndTracks: (input: {
    /** The type of entity to return. Valid values: `artists` or `tracks`  */
    type: "artists" | "tracks";
    /** Over what time frame the affinities are computed. Valid values: `long_term` (calculated from ~1 year of data and including all new data as it becomes available), `medium_term` (approximately last 6 months), `short_term` (approximately last 4 weeks). Default: `medium_term`  */
    time_range?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingObject & { items?: (ArtistObject | TrackObject)[] }>;

  /**
   * Get public profile information about a Spotify user. 
   */
  getUsersProfile: (input: {
    /** The user's [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids).  */
    user_id: string;
  }) => Promise<PublicUserObject>;

  /**
   * Get a list of the playlists owned or followed by a Spotify user. 
   */
  getListUsersPlaylists: (input: {
    /** The user's [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids).  */
    user_id: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first playlist to return. Default: 0 (the first object). Maximum offset: 100.000\. Use with `limit` to get the next set of playlists.  */
    offset?: number;
  }) => Promise<PagingPlaylistObject>;

  /**
   * **Deprecated**: Use [Create Playlist](/documentation/web-api/reference/create-playlist) instead.  Create a playlist for a Spotify user. (The playlist will be empty until you [add tracks](/documentation/web-api/reference/add-tracks-to-playlist).) Each user is generally limited to a maximum of 11000 playlists. 
   */
  createPlaylistForUser: (input: {
    /** The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.  */
    name: string;
    /** Defaults to `true`. The playlist's public/private status (if it should be added to the user's profile or not): `true` the playlist will be public, `false` the playlist will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/web-api/concepts/scopes/#list-of-scopes). For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)  */
    public?: boolean;
    /** Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/web-api/concepts/scopes/#list-of-scopes)._  */
    collaborative?: boolean;
    /** value for playlist description as displayed in Spotify Clients and in the Web API.  */
    description?: string;
    /** The user's [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids).  */
    user_id: string;
    [key: string]: unknown;
  }) => Promise<PlaylistObject>;

  /**
   * Add the current user as a follower of a playlist.  **Note:** This endpoint is deprecated. Use [Save Items to Library](/documentation/web-api/reference/save-library-items) instead. 
   */
  followPlaylist: (input: {
    /** Defaults to `true`. If `true` the playlist will be included in user's public playlists (added to profile), if `false` it will remain private. For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)  */
    public?: boolean;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    [key: string]: unknown;
  }) => Promise<undefined>;

  /**
   * Remove the current user as a follower of a playlist.  **Note:** This endpoint is deprecated. Use [Remove Items from Library](/documentation/web-api/reference/remove-library-items) instead. 
   */
  unfollowPlaylist: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of Spotify featured playlists (shown, for example, on a Spotify player's 'Browse' tab). 
   */
  getFeaturedPlaylists: (input: {
    /** The desired language, consisting of an [ISO 639-1](http://en.wikipedia.org/wiki/ISO_639-1) language code and an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning &quot;Spanish (Mexico)&quot;. Provide this parameter if you want the category strings returned in a particular language.<br/> _**Note**: if `locale` is not supplied, or if the specified language is not available, the category strings returned will be in the Spotify default language (American English)._  */
    locale?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingFeaturedPlaylistObject>;

  /**
   * Get a list of categories used to tag items in Spotify (on, for example, the Spotify player’s “Browse” tab). 
   */
  getCategories: (input: {
    /** The desired language, consisting of an [ISO 639-1](http://en.wikipedia.org/wiki/ISO_639-1) language code and an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning &quot;Spanish (Mexico)&quot;. Provide this parameter if you want the category strings returned in a particular language.<br/> _**Note**: if `locale` is not supplied, or if the specified language is not available, the category strings returned will be in the Spotify default language (American English)._  */
    locale?: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<{ categories: PagingObject & { items?: (CategoryObject)[] } }>;

  /**
   * Get a single category used to tag items in Spotify (on, for example, the Spotify player’s “Browse” tab). 
   */
  getACategory: (input: {
    /** The [Spotify category ID](/documentation/web-api/concepts/spotify-uris-ids) for the category.  */
    category_id: string;
    /** The desired language, consisting of an [ISO 639-1](http://en.wikipedia.org/wiki/ISO_639-1) language code and an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning &quot;Spanish (Mexico)&quot;. Provide this parameter if you want the category strings returned in a particular language.<br/> _**Note**: if `locale` is not supplied, or if the specified language is not available, the category strings returned will be in the Spotify default language (American English)._  */
    locale?: string;
  }) => Promise<CategoryObject>;

  /**
   * Get a list of Spotify playlists tagged with a particular category. 
   */
  getACategoriesPlaylists: (input: {
    /** The [Spotify category ID](/documentation/web-api/concepts/spotify-uris-ids) for the category.  */
    category_id: string;
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<PagingFeaturedPlaylistObject>;

  /**
   * Get the current image associated with a specific playlist. 
   */
  getPlaylistCover: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
  }) => Promise<(ImageObject)[]>;

  /**
   * Replace the image used to represent a specific playlist. 
   */
  uploadCustomPlaylistCover: (input: {
    /** Base64 encoded JPEG image data, maximum payload size is 256 KB. */
    body?: string;
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of new album releases featured in Spotify (shown, for example, on a Spotify player’s “Browse” tab). 
   */
  getNewReleases: (input: {
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.  */
    offset?: number;
  }) => Promise<{ albums: PagingSimplifiedAlbumObject }>;

  /**
   * Get the current user's followed artists. 
   */
  getFollowed: (input: {
    /** The ID type: currently only `artist` is supported.  */
    type: "artist";
    /** The last artist ID retrieved from the previous request.  */
    after?: string;
    /** The maximum number of items to return. Default: 20\. Minimum: 1\. Maximum: 50\.  */
    limit?: number;
  }) => Promise<{ artists: CursorPagingSimplifiedArtistObject }>;

  /**
   * Add the current user as a follower of one or more artists or other Spotify users.  **Note:** This endpoint is deprecated. Use [Save Items to Library](/documentation/web-api/reference/save-library-items) instead. 
   */
  followArtistsUsers: (input: {
    /** A JSON array of the artist or user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `{ids:["74ASZWbe4lXaubB36ztrGX", "08td7MxkoHQkXnWAYD8d6Q"]}`. A maximum of 50 IDs can be sent in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._  */
    ids: (string)[];
    /** The ID type.  */
    type: "artist" | "user";
    /** A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). A maximum of 50 IDs can be sent in one request.  */
    queryIds: string;
    [key: string]: unknown;
  }, options?: { query: { ids: string } }) => Promise<undefined>;

  /**
   * Remove the current user as a follower of one or more artists or other Spotify users.  **Note:** This endpoint is deprecated. Use [Remove Items from Library](/documentation/web-api/reference/remove-library-items) instead. 
   */
  unfollowArtistsUsers: (input: {
    /** A JSON array of the artist or user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `{ids:["74ASZWbe4lXaubB36ztrGX", "08td7MxkoHQkXnWAYD8d6Q"]}`. A maximum of 50 IDs can be sent in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._  */
    ids?: (string)[];
    /** The ID type: either `artist` or `user`.  */
    type: "artist" | "user";
    /** A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=74ASZWbe4lXaubB36ztrGX,08td7MxkoHQkXnWAYD8d6Q`. A maximum of 50 IDs can be sent in one request.  */
    queryIds: string;
    [key: string]: unknown;
  }, options?: { query: { ids: string } }) => Promise<undefined>;

  /**
   * Check to see if the current user is following one or more artists or other Spotify users.  **Note:** This endpoint is deprecated. Use [Check User's Saved Items](/documentation/web-api/reference/check-library-contains) instead. 
   */
  checkCurrentUserFollows: (input: {
    /** The ID type: either `artist` or `user`.  */
    type: "artist" | "user";
    /** A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) to check. For example: `ids=74ASZWbe4lXaubB36ztrGX,08td7MxkoHQkXnWAYD8d6Q`. A maximum of 50 IDs can be sent in one request.  */
    ids: string;
  }) => Promise<(boolean)[]>;

  /**
   * Check to see if the current user is following a specified playlist.  **Note:** This endpoint is deprecated. Use [Check User's Saved Items](/documentation/web-api/reference/check-library-contains) instead. 
   */
  checkIfUserFollowsPlaylist: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.  */
    playlist_id: string;
    /** **Deprecated** A single item list containing current user's [Spotify Username](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 1 id.  */
    ids?: string;
  }) => Promise<(boolean)[]>;

  /**
   * Get audio features for multiple tracks based on their Spotify IDs. 
   */
  getSeveralAudioFeatures: (input: {
    /** A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the tracks. Maximum: 100 IDs.  */
    ids: string;
  }) => Promise<{ audio_features: (AudioFeaturesObject)[] }>;

  /**
   * Get audio feature information for a single track identified by its unique Spotify ID. 
   */
  getAudioFeatures: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the track.  */
    id: string;
  }) => Promise<AudioFeaturesObject>;

  /**
   * Get a low-level audio analysis for a track in the Spotify catalog. The audio analysis describes the track’s structure and musical content, including rhythm, pitch, and timbre. 
   */
  getAudioAnalysis: (input: {
    /** The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the track.  */
    id: string;
  }) => Promise<AudioAnalysisObject>;

  /**
   * Recommendations are generated based on the available information for a given seed entity and matched against similar artists and tracks. If there is sufficient information about the provided seeds, a list of tracks will be returned together with pool size details.  For artists and tracks that are very new or obscure there might not be enough data to generate a list of tracks. 
   */
  getRecommendations: (input: {
    /** The target size of the list of recommended tracks. For seeds with unusually small pools or when highly restrictive filtering is applied, it may be impossible to generate the requested number of recommended tracks. Debugging information for such cases is available in the response. Default: 20\. Minimum: 1\. Maximum: 100.  */
    limit?: number;
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** A comma separated list of [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for seed artists.  Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.<br/> _**Note**: only required if `seed_genres` and `seed_tracks` are not set_.  */
    seed_artists: string;
    /** A comma separated list of any genres in the set of [available genre seeds](/documentation/web-api/reference/get-recommendation-genres). Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.<br/> _**Note**: only required if `seed_artists` and `seed_tracks` are not set_.  */
    seed_genres: string;
    /** A comma separated list of [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for a seed track.  Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.<br/> _**Note**: only required if `seed_artists` and `seed_genres` are not set_.  */
    seed_tracks: string;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_acousticness?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_acousticness?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_acousticness?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_danceability?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_danceability?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_danceability?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_duration_ms?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_duration_ms?: number;
    /** Target duration of the track (ms) */
    target_duration_ms?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_energy?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_energy?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_energy?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_instrumentalness?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_instrumentalness?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_instrumentalness?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_key?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_key?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_key?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_liveness?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_liveness?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_liveness?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_loudness?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_loudness?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_loudness?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_mode?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_mode?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_mode?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_popularity?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_popularity?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_popularity?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_speechiness?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_speechiness?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_speechiness?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_tempo?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_tempo?: number;
    /** Target tempo (BPM) */
    target_tempo?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_time_signature?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_time_signature?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_time_signature?: number;
    /** For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.  */
    min_valence?: number;
    /** For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.  */
    max_valence?: number;
    /** For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.  */
    target_valence?: number;
  }) => Promise<RecommendationsObject>;

  /**
   * Retrieve a list of available genres seed parameter values for [recommendations](/documentation/web-api/reference/get-recommendations). 
   */
  getRecommendationGenres: () => Promise<{ genres: (string)[] }>;

  /**
   * Get information about the user’s current playback state, including track or episode, progress, and active device. 
   */
  getInformationAboutTheUsersCurrentPlayback: (input: {
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/> _**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/> In addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.  */
    additional_types?: string;
  }) => Promise<CurrentlyPlayingContextObject>;

  /**
   * Transfer playback to a new device and optionally begin playback. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  transferAUsersPlayback: (input: {
    /** A JSON array containing the ID of the device on which playback should be started/transferred.<br/>For example:`{device_ids:["74ASZWbe4lXaubB36ztrGX"]}`<br/>_**Note**: Although an array is accepted, only a single device_id is currently supported. Supplying more than one will return `400 Bad Request`_  */
    device_ids: (string)[];
    /** **true**: ensure playback happens on new device.<br/>**false** or not provided: keep the current playback state.  */
    play?: boolean;
    [key: string]: unknown;
  }) => Promise<undefined>;

  /**
   * Get information about a user’s available Spotify Connect devices. Some device models are not supported and will not be listed in the API response. 
   */
  getAUsersAvailableDevices: () => Promise<{ devices: (DeviceObject)[] }>;

  /**
   * Get the object currently being played on the user's Spotify account. 
   */
  getTheUsersCurrentlyPlayingTrack: (input: {
    /** An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).   If a country code is specified, only content that is available in that market will be returned.<br/>   If a valid user access token is specified in the request header, the country associated with   the user account will take priority over this parameter.<br/>   _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>   Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).  */
    market?: string;
    /** A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/> _**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/> In addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.  */
    additional_types?: string;
  }) => Promise<CurrentlyPlayingContextObject>;

  /**
   * Start a new context or resume current playback on the user's active device. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  startAUsersPlayback: (input: {
    /** Optional. Spotify URI of the context to play. Valid contexts are albums, artists & playlists. `{context_uri:"spotify:album:1Je1IMUlBXcx1Fz0WE7oPT"}`  */
    context_uri?: string;
    /** Optional. A JSON array of the Spotify track URIs to play. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh", "spotify:track:1301WleyT98MSxVHPZCA6M"]}`  */
    uris?: (string)[];
    /** Optional. Indicates from where in the context playback should start. Only available when context_uri corresponds to an album or playlist object "position" is zero based and can’t be negative. Example: `"offset": {"position": 5}` "uri" is a string representing the uri of the item to start at. Example: `"offset": {"uri": "spotify:track:1301WleyT98MSxVHPZCA6M"}`  */
    offset?: { [key: string]: unknown };
    /** integer */
    position_ms?: number;
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target. */
    device_id?: string;
    [key: string]: unknown;
  }) => Promise<undefined>;

  /**
   * Pause playback on the user's account. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  pauseAUsersPlayback: (input: {
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target.  */
    device_id?: string;
  }) => Promise<undefined>;

  /**
   * Skips to next track in the user’s queue. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  skipUsersPlaybackToNextTrack: (input: {
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target. */
    device_id?: string;
  }) => Promise<undefined>;

  /**
   * Skips to previous track in the user’s queue. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  skipUsersPlaybackToPreviousTrack: (input: {
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target.  */
    device_id?: string;
  }) => Promise<undefined>;

  /**
   * Seeks to the given position in the user’s currently playing track. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  seekToPositionInCurrentlyPlayingTrack: (input: {
    /** The position in milliseconds to seek to. Must be a positive number. Passing in a position that is greater than the length of the track will cause the player to start playing the next song.  */
    position_ms: number;
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target.  */
    device_id?: string;
  }) => Promise<undefined>;

  /**
   * Set the repeat mode for the user's playback. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  setRepeatModeOnUsersPlayback: (input: {
    /** **track**, **context** or **off**.<br/> **track** will repeat the current track.<br/> **context** will repeat the current context.<br/> **off** will turn repeat off.  */
    state: string;
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target.  */
    device_id?: string;
  }) => Promise<undefined>;

  /**
   * Set the volume for the user’s current playback device. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  setVolumeForUsersPlayback: (input: {
    /** The volume to set. Must be a value from 0 to 100 inclusive.  */
    volume_percent: number;
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target.  */
    device_id?: string;
  }) => Promise<undefined>;

  /**
   * Toggle shuffle on or off for user’s playback. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  toggleShuffleForUsersPlayback: (input: {
    /** **true** : Shuffle user's playback.<br/> **false** : Do not shuffle user's playback.  */
    state: boolean;
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target.  */
    device_id?: string;
  }) => Promise<undefined>;

  /**
   * Get tracks from the current user's recently played tracks. _**Note**: Currently doesn't support podcast episodes._ 
   */
  getRecentlyPlayed: (input: {
    /** The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.  */
    limit?: number;
    /** A Unix timestamp in milliseconds. Returns all items after (but not including) this cursor position. If `after` is specified, `before` must not be specified.  */
    after?: number;
    /** A Unix timestamp in milliseconds. Returns all items before (but not including) this cursor position. If `before` is specified, `after` must not be specified.  */
    before?: number;
  }) => Promise<CursorPagingPlayHistoryObject>;

  /**
   * Get the list of objects that make up the user's queue. 
   */
  getQueue: () => Promise<QueueObject>;

  /**
   * Add an item to be played next in the user's current playback queue. This API only works for users who have Spotify Premium. The order of execution is not guaranteed when you use this API with other Player API endpoints. 
   */
  addToQueue: (input: {
    /** The uri of the item to add to the queue. Must be a track or an episode uri.  */
    uri: string;
    /** The id of the device this command is targeting. If not supplied, the user's currently active device is the target.  */
    device_id?: string;
  }) => Promise<undefined>;

  /**
   * Get the list of markets where Spotify is available. 
   */
  getAvailableMarkets: () => Promise<{ markets?: (string)[] }>;
};

export * from "./schemas.js";
