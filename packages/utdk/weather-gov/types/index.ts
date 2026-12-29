import type { ActiveAlertCollectionGeoJson, AlertCertainty, AlertCollectionGeoJson, AlertGeoJson, AlertId, AlertSeverity, AlertUrgency, AreaCode, AtsuIdentifier, BinaryFile, CenterWeatherAdvisoryCollectionGeoJson, CenterWeatherAdvisoryGeoJson, CenterWeatherServiceUnitJsonLd, Date, Gridpoint12HForecastGeoJson, GridpointForecastUnits, GridpointGeoJson, GridpointHourlyForecastGeoJson, Iso8601Duration, Iso8601Interval, JsonLdContext, MarineRegionCode, NwsCenterWeatherServiceUnitId, NwsForecastOfficeId, NwsOfficeId, NwsZoneId, NwsZoneType, ObservationCollectionGeoJson, ObservationGeoJson, ObservationStationCollectionGeoJson, ObservationStationGeoJson, Office, OfficeBriefing, OfficeHeadline, OfficeHeadlineCollection, OfficeWeatherStoryCollection, PointGeoJson, PointString, RegionCode, SigmetCollectionGeoJson, SigmetGeoJson, SigmetSequenceNumber, TextProduct, TextProductCollection, TextProductLocationCollection, TextProductTypeCollection, Time, ZoneCollectionGeoJson, ZoneForecastGeoJson, ZoneGeoJson } from "./schemas.js";

export type WeatherGovClient = {
  /**
   * Returns all alerts
   */
  alertsQuery: (input: {
    /** List only active alerts (use /alerts/active endpoints instead) */
    active?: boolean;
    /** Start time */
    start?: string;
    /** End time */
    end?: string;
    /** Status (actual, exercise, system, test, draft) */
    status?: ("actual" | "exercise" | "system" | "test" | "draft")[];
    /** Message type (alert, update, cancel) */
    message_type?: ("alert" | "update" | "cancel")[];
    /** Event name */
    event?: (string)[];
    /** Event code */
    code?: (string)[];
    /** State/territory code or marine area code This parameter is incompatible with the following parameters: point, region, region_type, zone  */
    area?: (AreaCode)[];
    point?: PointString;
    /** Marine region code This parameter is incompatible with the following parameters: area, point, region_type, zone  */
    region?: (MarineRegionCode)[];
    /** Region type (land or marine) This parameter is incompatible with the following parameters: area, point, region, zone  */
    region_type?: "land" | "marine";
    /** Zone ID (forecast or county) This parameter is incompatible with the following parameters: area, point, region, region_type  */
    zone?: (NwsZoneId)[];
    /** Urgency (immediate, expected, future, past, unknown) */
    urgency?: (AlertUrgency)[];
    /** Severity (extreme, severe, moderate, minor, unknown) */
    severity?: (AlertSeverity)[];
    /** Certainty (observed, likely, possible, unlikely, unknown) */
    certainty?: (AlertCertainty)[];
    /** Limit */
    limit?: number;
    /** Pagination cursor */
    cursor?: string;
  }) => Promise<AlertCollectionGeoJson>;

  /**
   * Returns all currently active alerts
   */
  alertsActive: (input: {
    /** Status (actual, exercise, system, test, draft) */
    status?: ("actual" | "exercise" | "system" | "test" | "draft")[];
    /** Message type (alert, update, cancel) */
    message_type?: ("alert" | "update" | "cancel")[];
    /** Event name */
    event?: (string)[];
    /** Event code */
    code?: (string)[];
    /** State/territory code or marine area code This parameter is incompatible with the following parameters: point, region, region_type, zone  */
    area?: (AreaCode)[];
    point?: PointString;
    /** Marine region code This parameter is incompatible with the following parameters: area, point, region_type, zone  */
    region?: (MarineRegionCode)[];
    /** Region type (land or marine) This parameter is incompatible with the following parameters: area, point, region, zone  */
    region_type?: "land" | "marine";
    /** Zone ID (forecast or county) This parameter is incompatible with the following parameters: area, point, region, region_type  */
    zone?: (NwsZoneId)[];
    /** Urgency (immediate, expected, future, past, unknown) */
    urgency?: (AlertUrgency)[];
    /** Severity (extreme, severe, moderate, minor, unknown) */
    severity?: (AlertSeverity)[];
    /** Certainty (observed, likely, possible, unlikely, unknown) */
    certainty?: (AlertCertainty)[];
  }) => Promise<ActiveAlertCollectionGeoJson>;

  /**
   * Returns info on the number of active alerts
   */
  alertsActiveCount: () => Promise<{ total?: number; land?: number; marine?: number; regions?: { [key: string]: number | undefined }; areas?: { [key: string]: number | undefined }; zones?: { [key: string]: number | undefined } }>;

  /**
   * Returns active alerts for the given NWS public zone or county
   */
  alertsActiveZone: (input: {
    zoneId: NwsZoneId;
  }) => Promise<ActiveAlertCollectionGeoJson>;

  /**
   * Returns active alerts for the given area (state or marine area)
   */
  alertsActiveArea: (input: {
    area: AreaCode;
  }) => Promise<ActiveAlertCollectionGeoJson>;

  /**
   * Returns active alerts for the given marine region
   */
  alertsActiveRegion: (input: {
    region: MarineRegionCode;
  }) => Promise<ActiveAlertCollectionGeoJson>;

  /**
   * Returns a list of alert types
   */
  alertsTypes: () => Promise<{ eventTypes?: (string)[] }>;

  /**
   * Returns a specific alert
   */
  alertsSingle: (input: {
    id: AlertId;
  }) => Promise<AlertGeoJson>;

  /**
   * Returns metadata about a Center Weather Service Unit
   */
  cwsu: (input: {
    cwsuId: NwsCenterWeatherServiceUnitId;
  }) => Promise<CenterWeatherServiceUnitJsonLd>;

  /**
   * Returns a list of Center Weather Advisories from a CWSU
   */
  cwas: (input: {
    cwsuId: NwsCenterWeatherServiceUnitId;
  }) => Promise<CenterWeatherAdvisoryCollectionGeoJson>;

  /**
   * Returns a list of Center Weather Advisories from a CWSU
   */
  cwa: (input: {
    cwsuId: NwsCenterWeatherServiceUnitId;
    date: Date;
    /** Sequence number */
    sequence: number;
  }) => Promise<CenterWeatherAdvisoryGeoJson>;

  /**
   * Returns a list of SIGMET/AIRMETs
   */
  sigmetQuery: (input: {
    /** Start time */
    start?: string;
    /** End time */
    end?: string;
    date?: Date;
    atsu?: AtsuIdentifier;
    sequence?: SigmetSequenceNumber;
  }) => Promise<SigmetCollectionGeoJson>;

  /**
   * Returns a list of SIGMET/AIRMETs for the specified ATSU
   */
  sigmetsByAtsu: (input: {
    atsu: AtsuIdentifier;
  }) => Promise<SigmetCollectionGeoJson>;

  /**
   * Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date
   */
  sigmetsByAtsuByDate: (input: {
    atsu: AtsuIdentifier;
    date: Date;
  }) => Promise<SigmetCollectionGeoJson>;

  /**
   * Returns a specific SIGMET/AIRMET
   */
  sigmet: (input: {
    atsu: AtsuIdentifier;
    date: Date;
    time: Time;
  }) => Promise<SigmetGeoJson>;

  /**
   * Returns glossary terms
   */
  glossary: () => Promise<{ "@context"?: JsonLdContext; glossary?: ({ term?: string; definition?: string })[] }>;

  /**
   * Returns raw numerical forecast data for a 2.5km grid area
   */
  gridpoint: (input: {
    wfo: NwsForecastOfficeId;
    /** Forecast grid X coordinate */
    x: number;
    /** Forecast grid Y coordinate */
    y: number;
  }) => Promise<GridpointGeoJson>;

  /**
   * Returns a textual forecast for a 2.5km grid area
   */
  gridpointForecast: (input: {
    wfo: NwsForecastOfficeId;
    /** Forecast grid X coordinate */
    x: number;
    /** Forecast grid Y coordinate */
    y: number;
    units?: GridpointForecastUnits;
    /** Enable future and experimental features (see documentation for more info): * forecast_temperature_qv: Represent temperature as QuantitativeValue * forecast_wind_speed_qv: Represent wind speed as QuantitativeValue  */
    "Feature-Flags"?: ("forecast_temperature_qv" | "forecast_wind_speed_qv")[];
  }, options?: { headers?: { "Feature-Flags"?: ("forecast_temperature_qv" | "forecast_wind_speed_qv")[] } }) => Promise<Gridpoint12HForecastGeoJson>;

  /**
   * Returns a textual hourly forecast for a 2.5km grid area
   */
  gridpointForecastHourly: (input: {
    wfo: NwsForecastOfficeId;
    /** Forecast grid X coordinate */
    x: number;
    /** Forecast grid Y coordinate */
    y: number;
    units?: GridpointForecastUnits;
    /** Enable future and experimental features (see documentation for more info): * forecast_temperature_qv: Represent temperature as QuantitativeValue * forecast_wind_speed_qv: Represent wind speed as QuantitativeValue  */
    "Feature-Flags"?: ("forecast_temperature_qv" | "forecast_wind_speed_qv")[];
  }, options?: { headers?: { "Feature-Flags"?: ("forecast_temperature_qv" | "forecast_wind_speed_qv")[] } }) => Promise<GridpointHourlyForecastGeoJson>;

  /**
   * Returns a list of approved observation stations
   */
  gridpointStations: (input: {
    wfo: NwsForecastOfficeId;
    /** Forecast grid X coordinate */
    x: number;
    /** Forecast grid Y coordinate */
    y: number;
    /** Limit */
    limit?: number;
  }) => Promise<ObservationStationCollectionGeoJson>;

  /**
   * Returns a list of marine observation stations within 1,000 nautical miles
   */
  gridpointStationsMarine: (input: {
    wfo: NwsForecastOfficeId;
    /** Forecast grid X coordinate */
    x: number;
    /** Forecast grid Y coordinate */
    y: number;
    /** Limit */
    limit?: number;
  }) => Promise<ObservationStationCollectionGeoJson>;

  /**
   * Returns a list of observations for a given station
   */
  stationObservationList: (input: {
    /** Observation station ID */
    stationId: string;
    /** Start time */
    start?: string;
    /** End time */
    end?: string;
    /** Pagination cursor */
    cursor?: string;
    /** Limit */
    limit?: number;
  }) => Promise<ObservationCollectionGeoJson>;

  /**
   * Returns the latest observation for a station
   */
  stationObservationLatest: (input: {
    /** Observation station ID */
    stationId: string;
    /** Require QC */
    require_qc?: boolean;
  }) => Promise<ObservationGeoJson>;

  /**
   * Returns a single observation.
   */
  stationObservationTime: (input: {
    /** Observation station ID */
    stationId: string;
    /** Timestamp of requested observation */
    time: string;
  }) => Promise<ObservationGeoJson>;

  /**
   * Returns Terminal Aerodrome Forecasts for the specified airport station.
   */
  tafs: (input: {
    /** Observation station ID */
    stationId: string;
  }) => Promise<unknown>;

  /**
   * Returns a single Terminal Aerodrome Forecast.
   */
  taf: (input: {
    /** Observation station ID */
    stationId: string;
    date: Date;
    time: Time;
  }) => Promise<unknown>;

  /**
   * Returns a list of observation stations.
   */
  obsStations: (input: {
    /** Filter by observation station ID */
    id?: (string)[];
    /** Filter by state/marine area code */
    state?: (AreaCode)[];
    /** Limit */
    limit?: number;
    /** Pagination cursor */
    cursor?: string;
  }) => Promise<ObservationStationCollectionGeoJson>;

  /**
   * Returns metadata about a given observation station
   */
  obsStation: (input: {
    /** Observation station ID */
    stationId: string;
  }) => Promise<ObservationStationGeoJson>;

  /**
   * Returns metadata about a NWS forecast office
   */
  office: (input: {
    officeId: NwsOfficeId;
  }) => Promise<Office>;

  /**
   * Returns active briefing for an NWS office
   */
  officeBriefing: (input: {
    officeId: NwsOfficeId;
  }) => Promise<OfficeBriefing>;

  /**
   * Returns the latest briefing for an office
   */
  officeBriefingDownloadLatest: (input: {
    officeId: NwsOfficeId;
  }) => Promise<unknown>;

  /**
   * Returns a briefing for an office
   */
  officeBriefingDownload: (input: {
    officeId: NwsOfficeId;
    /** . */
    briefingId: string;
  }) => Promise<BinaryFile>;

  /**
   * Returns a specific news headline for a given NWS office
   */
  officeHeadline: (input: {
    officeId: NwsOfficeId;
    /** Headline record ID */
    headlineId: string;
  }) => Promise<OfficeHeadline>;

  /**
   * Returns a list of news headlines for a given NWS office
   */
  officeHeadlines: (input: {
    officeId: NwsOfficeId;
  }) => Promise<OfficeHeadlineCollection>;

  /**
   * Returns active weather stories for an NWS office
   */
  officeWeatherstory: (input: {
    officeId: NwsOfficeId;
  }) => Promise<OfficeWeatherStoryCollection>;

  /**
   * Returns the image for a weather story
   */
  officeWeatherstoryImage: (input: {
    officeId: NwsOfficeId;
    /** . */
    imageId: string;
  }) => Promise<BinaryFile>;

  /**
   * Returns metadata about a given latitude/longitude point
   */
  point: (input: {
    /** Latitude */
    latitude: number;
    /** Longitude */
    longitude: number;
  }) => Promise<PointGeoJson>;

  /**
   * Returns NOAA Weather Radio broadcast script for a latitude/longitude point
   * @see https://www.w3.org/TR/speech-synthesis/
   */
  pointRadio: (input: {
    /** Latitude */
    latitude: number;
    /** Longitude */
    longitude: number;
  }) => Promise<unknown>;

  /**
   * Returns a list of radar servers
   */
  radarServers: (input: {
    /** Show records from specific reporting host */
    reportingHost?: string;
  }) => Promise<unknown>;

  /**
   * Returns metadata about a given radar server
   */
  radarServer: (input: {
    /** Server ID */
    id: string;
    /** Show records from specific reporting host */
    reportingHost?: string;
  }) => Promise<unknown>;

  /**
   * Returns a list of radar spgds
   */
  radarSpgds: (input: {
    published?: Iso8601Interval;
  }) => Promise<unknown>;

  /**
   * Returns a list of radar stations
   */
  radarStations: (input: {
    /** Limit results to a specific station type or types */
    stationType?: (string)[];
    /** Show RDA and latency info from specific reporting host */
    reportingHost?: string;
    /** Show latency info from specific LDM host */
    host?: string;
  }) => Promise<unknown>;

  /**
   * Returns metadata about a given radar station
   */
  radarStation: (input: {
    /** Radar station ID */
    stationId: string;
    /** Show RDA and latency info from specific reporting host */
    reportingHost?: string;
    /** Show latency info from specific LDM host */
    host?: string;
  }) => Promise<unknown>;

  /**
   * Returns metadata about a given radar station alarms
   */
  radarStationAlarms: (input: {
    /** Radar station ID */
    stationId: string;
  }) => Promise<unknown>;

  /**
   * Returns metadata about a given radar queue
   */
  radarQueue: (input: {
    /** LDM host */
    host: "rds" | "tds";
    /** Record limit */
    limit?: number;
    arrived?: Iso8601Interval;
    created?: Iso8601Interval;
    published?: Iso8601Interval;
    /** Station identifier */
    station?: string;
    /** Record type */
    type?: string;
    /** Originating product feed */
    feed?: string;
    /** Resolution version */
    resolution?: number;
  }) => Promise<unknown>;

  /**
   * Returns metadata about a given radar wind profiler
   */
  radarProfiler: (input: {
    /** Profiler station ID */
    stationId: string;
    time?: Iso8601Interval;
    interval?: Iso8601Duration;
  }) => Promise<unknown>;

  /**
   * Returns a collection of transmitters
   * @see https://www.w3.org/TR/speech-synthesis/
   */
  transmitters: (input: {
    /** Pagination cursor */
    cursor?: string;
  }) => Promise<unknown>;

  /**
   * Returns a single transmitter
   * @see https://www.w3.org/TR/speech-synthesis/
   */
  transmitter: (input: {
    /** The call sign identifier for a NOAA transmitter station. */
    callSign: string;
  }) => Promise<unknown>;

  /**
   * Returns NOAA Weather Radio broadcast script for a transmitter
   * @see https://www.w3.org/TR/speech-synthesis/
   */
  areaRadio: (input: {
    /** The call sign identifier for a NOAA transmitter station. */
    callSign: string;
  }) => Promise<unknown>;

  /**
   * Returns a list of text products
   */
  productsQuery: (input: {
    /** Location id */
    location?: (string)[];
    /** Start time */
    start?: string;
    /** End time */
    end?: string;
    /** Issuing office */
    office?: (string)[];
    /** WMO id code */
    wmoid?: (string)[];
    /** Product code */
    type?: (string)[];
    /** Limit */
    limit?: number;
  }) => Promise<TextProductCollection>;

  /**
   * Returns a list of valid text product issuance locations
   */
  productLocations: () => Promise<TextProductLocationCollection>;

  /**
   * Returns a list of valid text product types and codes
   */
  productTypes: () => Promise<TextProductTypeCollection>;

  /**
   * Returns a specific text product
   */
  product: (input: {
    /** . */
    productId: string;
  }) => Promise<TextProduct>;

  /**
   * Returns a list of text products of a given type
   */
  productsType: (input: {
    /** . */
    typeId: string;
  }) => Promise<TextProductCollection>;

  /**
   * Returns a list of valid text product issuance locations for a given product type
   */
  productsTypeLocations: (input: {
    /** . */
    typeId: string;
  }) => Promise<TextProductLocationCollection>;

  /**
   * Returns a list of valid text product types for a given issuance location
   */
  locationProducts: (input: {
    /** . */
    locationId: string;
  }) => Promise<TextProductTypeCollection>;

  /**
   * Returns a list of text products of a given type for a given issuance location
   */
  productsTypeLocation: (input: {
    /** . */
    typeId: string;
    /** . */
    locationId: string;
  }) => Promise<TextProductCollection>;

  /**
   * Returns latest text products of a given type for a given issuance location with product text
   */
  latestProductTypeLocation: (input: {
    /** . */
    typeId: string;
    /** . */
    locationId: string;
  }) => Promise<TextProduct>;

  /**
   * Returns a list of zones
   */
  zoneList: (input: {
    /** Zone ID (forecast or county) */
    id?: (NwsZoneId)[];
    /** State/marine area code */
    area?: (AreaCode)[];
    /** Region code */
    region?: (RegionCode)[];
    /** Zone type */
    type?: (NwsZoneType)[];
    point?: PointString;
    /** Include geometry in results (true/false) */
    include_geometry?: boolean;
    /** Limit */
    limit?: number;
    /** Effective date/time */
    effective?: string;
  }) => Promise<ZoneCollectionGeoJson>;

  /**
   * Returns a list of zones of a given type
   */
  zoneListType: (input: {
    type: NwsZoneType;
    /** Zone ID (forecast or county) */
    id?: (NwsZoneId)[];
    /** State/marine area code */
    area?: (AreaCode)[];
    /** Region code */
    region?: (RegionCode)[];
    /** Zone type */
    queryType?: (NwsZoneType)[];
    point?: PointString;
    /** Include geometry in results (true/false) */
    include_geometry?: boolean;
    /** Limit */
    limit?: number;
    /** Effective date/time */
    effective?: string;
  }) => Promise<ZoneCollectionGeoJson>;

  /**
   * Returns metadata about a given zone
   */
  zone: (input: {
    type: NwsZoneType;
    zoneId: NwsZoneId;
    /** Effective date/time */
    effective?: string;
  }) => Promise<ZoneGeoJson>;

  /**
   * Returns the current zone forecast for a given zone
   */
  zoneForecast: (input: {
    /** Zone type */
    type: string;
    zoneId: NwsZoneId;
  }) => Promise<ZoneForecastGeoJson>;

  /**
   * Returns transmitter object for a given zone
   */
  transmitterZone: (input: {
    /** Must be value 'county'. */
    type: "county";
    zoneId: NwsZoneId;
  }) => Promise<unknown>;

  /**
   * Returns a list of observations for a given zone
   */
  zoneObs: (input: {
    zoneId: NwsZoneId;
    /** Start date/time */
    start?: string;
    /** End date/time */
    end?: string;
    /** Limit */
    limit?: number;
  }) => Promise<ObservationCollectionGeoJson>;

  /**
   * Returns a list of observation stations for a given zone. Origin responses include Edge-Cache-Tag with nwsapi-zones; Akamai may hide it from clients.
   */
  zoneStations: (input: {
    zoneId: NwsZoneId;
    /** Limit */
    limit?: number;
    /** Pagination cursor */
    cursor?: string;
  }) => Promise<ObservationStationCollectionGeoJson>;

  /**
   * Returns a list of marine observation stations for a given zone. Origin responses include Edge-Cache-Tag with nwsapi-zones; Akamai may hide it from clients.
   */
  zoneStationsMarine: (input: {
    zoneId: NwsZoneId;
    /** Limit */
    limit?: number;
    /** Pagination cursor */
    cursor?: string;
  }) => Promise<ObservationStationCollectionGeoJson>;
};

export * from "./schemas.js";
