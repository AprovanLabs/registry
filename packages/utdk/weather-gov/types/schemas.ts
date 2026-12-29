/** An object representing a public alert message. Unless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information. http://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation */
export type Alert = {
  id?: AlertId;
  /** A textual description of the area affected by the alert. */
  areaDesc?: string;
  /** Lists of codes for NWS public zones and counties affected by the alert. */
  geocode?: { UGC?: (NwsZoneId)[]; SAME?: (string)[] };
  /** An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification.  */
  affectedZones?: (string)[];
  /** A list of prior alerts that this alert updates or replaces. */
  references?: ({ "@id"?: string; identifier?: AlertId; sender?: string; sent?: string })[];
  /** The time of the origination of the alert message. */
  sent?: string;
  /** The effective time of the information of the alert message. */
  effective?: string;
  /** The expected time of the beginning of the subject event of the alert message. */
  onset?: string | null;
  /** The expiry time of the information of the alert message. */
  expires?: string;
  /** The expected end time of the subject event of the alert message. */
  ends?: string | null;
  status?: AlertStatus;
  messageType?: AlertMessageType;
  /** The code denoting the category of the subject event of the alert message. */
  category?: "Met" | "Geo" | "Safety" | "Security" | "Rescue" | "Fire" | "Health" | "Env" | "Transport" | "Infra" | "CBRNE" | "Other";
  severity?: AlertSeverity;
  certainty?: AlertCertainty;
  urgency?: AlertUrgency;
  /** The text denoting the type of the subject event of the alert message. */
  event?: string;
  /** Email address of the NWS webmaster. */
  sender?: string;
  /** The text naming the originator of the alert message. */
  senderName?: string;
  /** The text headline of the alert message. */
  headline?: string | null;
  /** The text describing the subject event of the alert message. */
  description?: string;
  /** The text describing the recommended action to be taken by recipients of the alert message.  */
  instruction?: string | null;
  /** The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test".  */
  note?: string | null;
  /** The code denoting the type of action recommended for the target audience. This corresponds to responseType in the CAP specification.  */
  response?: "Shelter" | "Evacuate" | "Prepare" | "Execute" | "Avoid" | "Monitor" | "Assess" | "AllClear" | "None";
  /** System-specific additional parameters associated with the alert message. The keys in this object correspond to parameter definitions in the NWS CAP specification.  */
  parameters?: { [key: string]: (unknown)[] | undefined };
  /** The code denoting the intended distribution of the alert message. */
  scope?: "Public" | "Restricted" | "Private";
  /** The code denoting the special handling of the alert message. */
  code?: string;
  /** The code denoting the language of the info sub-element of the alert message. */
  language?: string;
  /** The identifier of the hyperlink associating additional information within the alert message. */
  web?: string;
  /** System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification.  */
  eventCode?: { [key: string]: (unknown)[] | undefined };
};

export type ActiveAlertCollection = {
  /** A title describing the alert collection */
  title?: string;
  /** The last time a change occurred to this collection */
  updated?: string;
};

export type AlertCollection = {
  /** A title describing the alert collection */
  title?: string;
  /** The last time a change occurred to this collection */
  updated?: string;
  pagination?: PaginationInfo;
};

export type ActiveAlertCollectionGeoJson = GeoJsonFeatureCollection & { features?: ({ properties?: Alert })[] } & ActiveAlertCollection;

export type AlertCollectionGeoJson = GeoJsonFeatureCollection & { features?: ({ properties?: Alert })[] } & AlertCollection;

export type AlertGeoJson = GeoJsonFeature & { properties?: Alert };

/** The identifier of the alert message. */
export type AlertId = string;

export type AlertCertainty = "Observed" | "Likely" | "Possible" | "Unlikely" | "Unknown";

export type AlertMessageType = "Alert" | "Update" | "Cancel" | "Ack" | "Error";

export type AlertSeverity = "Extreme" | "Severe" | "Moderate" | "Minor" | "Unknown";

export type AlertStatus = "Actual" | "Exercise" | "System" | "Test" | "Draft";

export type AlertUrgency = "Immediate" | "Expected" | "Future" | "Past" | "Unknown";

/** State/territory codes and marine area codes */
export type AreaCode = StateTerritoryCode | MarineAreaCode;

/** An object representing sunrise, sunset, and twilight information for a location. */
export type AstronomicalData = {
  /** The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.  */
  sunrise?: string | null;
  /** The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.  */
  sunset?: string | null;
  /** The timestamp when the sun reaches its zenith.  */
  transit?: string | null;
  /** The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.  */
  civilTwilightBegin?: string | null;
  /** The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.  */
  civilTwilightEnd?: string | null;
  /** The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.  */
  nauticalTwilightBegin?: string | null;
  /** The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.  */
  nauticalTwilightEnd?: string | null;
  /** The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.  */
  astronomicalTwilightBegin?: string | null;
  /** The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.  */
  astronomicalTwilightEnd?: string | null;
};

/** ATSU Identifier */
export type AtsuIdentifier = string;

export type BinaryFile = string;

export type CenterWeatherAdvisoryCollectionGeoJson = GeoJsonFeatureCollection & { features?: ({ properties?: CenterWeatherAdvisory })[] };

export type CenterWeatherAdvisoryGeoJson = GeoJsonFeature & { properties?: CenterWeatherAdvisory };

export type CenterWeatherAdvisory = {
  id?: string;
  issueTime?: string;
  cwsu?: NwsCenterWeatherServiceUnitId;
  sequence?: number;
  start?: string;
  end?: string;
  observedProperty?: string;
  text?: string;
};

export type CenterWeatherServiceUnitJsonLd = Office;

/** Date (in YYYY-MM-DD format). */
export type Date = string;

/** A geometry represented in Well-Known Text (WKT) format. */
export type GeometryString = string | null;

/** A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonBoundingBox = (number)[];

/** A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonCoordinate = (number)[];

/** A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonGeometry = { type: "Point"; coordinates: GeoJsonCoordinate; bbox?: GeoJsonBoundingBox } | { type: "LineString"; coordinates: GeoJsonLineString; bbox?: GeoJsonBoundingBox } | { type: "Polygon"; coordinates: GeoJsonPolygon; bbox?: GeoJsonBoundingBox } | { type: "MultiPoint"; coordinates: (GeoJsonCoordinate)[]; bbox?: GeoJsonBoundingBox } | { type: "MultiLineString"; coordinates: (GeoJsonLineString)[]; bbox?: GeoJsonBoundingBox } | { type: "MultiPolygon"; coordinates: (GeoJsonPolygon)[]; bbox?: GeoJsonBoundingBox } | null;

/** A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonFeature = {
  "@context"?: JsonLdContext;
  id?: string;
  type: "Feature";
  geometry: GeoJsonGeometry;
  properties: { [key: string]: unknown };
};

/** A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonFeatureCollection = {
  "@context"?: JsonLdContext;
  type: "FeatureCollection";
  features: (GeoJsonFeature)[];
};

/** A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonLineString = (GeoJsonCoordinate)[];

/** A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format. */
export type GeoJsonPolygon = ((GeoJsonCoordinate)[])[];

/** Raw forecast data for a 2.5km grid square. This is a list of all potential data layers that may appear. Some layers may not be present in all areas. * temperature * dewpoint * maxTemperature * minTemperature * relativeHumidity * apparentTemperature * heatIndex * windChill * wetBulbGlobeTemperature * skyCover * windDirection * windSpeed * windGust * weather * hazards: Watch and advisory products in effect * heatRisk * probabilityOfPrecipitation * quantitativePrecipitation * iceAccumulation * snowfallAmount * snowLevel * ceilingHeight * visibility * transportWindSpeed * transportWindDirection * mixingHeight * hainesIndex * lightningActivityLevel * twentyFootWindSpeed * twentyFootWindDirection * waveHeight * wavePeriod * waveDirection * primarySwellHeight * primarySwellDirection * secondarySwellHeight * secondarySwellDirection * wavePeriod2 * windWaveHeight * dispersionIndex * pressure: Barometric pressure * probabilityOfTropicalStormWinds * probabilityOfHurricaneWinds * potentialOf15mphWinds * potentialOf25mphWinds * potentialOf35mphWinds * potentialOf45mphWinds * potentialOf20mphWindGusts * potentialOf30mphWindGusts * potentialOf40mphWindGusts * potentialOf50mphWindGusts * potentialOf60mphWindGusts * grasslandFireDangerIndex * probabilityOfThunder * davisStabilityIndex * atmosphericDispersionIndex * lowVisibilityOccurrenceRiskIndex * stability * redFlagThreatIndex */
export type Gridpoint = {
  "@context"?: JsonLdContext;
  geometry?: GeometryString;
  "@id"?: string;
  "@type"?: "wx:Gridpoint";
  updateTime?: string;
  validTimes?: Iso8601Interval;
  elevation?: QuantitativeValue;
  forecastOffice?: string;
  gridId?: string;
  gridX?: number;
  gridY?: number;
  weather?: { values: ({ validTime: Iso8601Interval; value: ({ coverage: "areas" | "brief" | "chance" | "definite" | "few" | "frequent" | "intermittent" | "isolated" | "likely" | "numerous" | "occasional" | "patchy" | "periods" | "scattered" | "slight_chance" | "widespread"; weather: "blowing_dust" | "blowing_sand" | "blowing_snow" | "drizzle" | "fog" | "freezing_fog" | "freezing_drizzle" | "freezing_rain" | "freezing_spray" | "frost" | "hail" | "haze" | "ice_crystals" | "ice_fog" | "rain" | "rain_showers" | "sleet" | "smoke" | "snow" | "snow_showers" | "thunderstorms" | "volcanic_ash" | "water_spouts"; intensity: "very_light" | "light" | "moderate" | "heavy"; visibility: QuantitativeValue; attributes: ("damaging_wind" | "dry_thunderstorms" | "flooding" | "gusty_wind" | "heavy_rain" | "large_hail" | "small_hail" | "tornadoes")[] })[] })[] };
  hazards?: { values: ({ validTime: Iso8601Interval; value: ({ phenomenon: string; significance: string; event_number: number | null })[] })[] };
  [key: string]: GridpointQuantitativeValueLayer | JsonLdContext | GeometryString | string | "wx:Gridpoint" | Iso8601Interval | QuantitativeValue | number | { values: ({ validTime: Iso8601Interval; value: ({ coverage: "areas" | "brief" | "chance" | "definite" | "few" | "frequent" | "intermittent" | "isolated" | "likely" | "numerous" | "occasional" | "patchy" | "periods" | "scattered" | "slight_chance" | "widespread"; weather: "blowing_dust" | "blowing_sand" | "blowing_snow" | "drizzle" | "fog" | "freezing_fog" | "freezing_drizzle" | "freezing_rain" | "freezing_spray" | "frost" | "hail" | "haze" | "ice_crystals" | "ice_fog" | "rain" | "rain_showers" | "sleet" | "smoke" | "snow" | "snow_showers" | "thunderstorms" | "volcanic_ash" | "water_spouts"; intensity: "very_light" | "light" | "moderate" | "heavy"; visibility: QuantitativeValue; attributes: ("damaging_wind" | "dry_thunderstorms" | "flooding" | "gusty_wind" | "heavy_rain" | "large_hail" | "small_hail" | "tornadoes")[] })[] })[] } | { values: ({ validTime: Iso8601Interval; value: ({ phenomenon: string; significance: string; event_number: number | null })[] })[] } | undefined;
};

/** A gridpoint layer consisting of quantitative values (numeric values with associated units of measure). */
export type GridpointQuantitativeValueLayer = {
  uom?: UnitOfMeasure;
  values: ({ validTime: Iso8601Interval; value: number | null })[];
};

export type GridpointGeoJson = GeoJsonFeature & { properties?: Gridpoint };

/** A multi-day forecast for a 2.5km grid square. */
export type Gridpoint12HForecast = {
  "@context"?: JsonLdContext;
  geometry?: GeometryString;
  units?: GridpointForecastUnits;
  /** The internal generator class used to create the forecast text (used for NWS debugging). */
  forecastGenerator?: string;
  /** The time this forecast data was generated. */
  generatedAt?: string;
  /** The last update time of the data this forecast was generated from. */
  updateTime?: string;
  validTimes?: Iso8601Interval;
  elevation?: QuantitativeValue;
  /** An array of forecast periods. */
  periods?: (Gridpoint12HForecastPeriod)[];
};

/** An hourly forecast for a 2.5km grid square. */
export type GridpointHourlyForecast = {
  "@context"?: JsonLdContext;
  geometry?: GeometryString;
  units?: GridpointForecastUnits;
  /** The internal generator class used to create the forecast text (used for NWS debugging). */
  forecastGenerator?: string;
  /** The time this forecast data was generated. */
  generatedAt?: string;
  /** The last update time of the data this forecast was generated from. */
  updateTime?: string;
  validTimes?: Iso8601Interval;
  elevation?: QuantitativeValue;
  /** An array of forecast periods. */
  periods?: (GridpointHourlyForecastPeriod)[];
};

/** An object containing forecast information for a specific time period (generally 12-hour or 1-hour). */
export type GridpointHourlyForecastPeriod = {
  /** Sequential period number. */
  number?: number;
  /** A textual identifier for the period. This value will not be present for hourly forecasts.  */
  name?: string;
  /** The starting time that this forecast period is valid for. */
  startTime?: string;
  /** The ending time that this forecast period is valid for. */
  endTime?: string;
  /** Indicates whether this period is daytime or nighttime. */
  isDaytime?: boolean;
  /** High/low temperature for the period, depending on whether the period is day or night. This property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.  */
  temperature?: QuantitativeValue | number;
  /** The unit of the temperature value (Fahrenheit or Celsius). This property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.  */
  temperatureUnit?: "F" | "C";
  /** If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)  */
  temperatureTrend?: "rising" | "falling";
  /** Probability of precipitation for the period. */
  probabilityOfPrecipitation?: QuantitativeValue;
  /** Dewpoint. Only provided in hourly forecasts.  */
  dewpoint?: QuantitativeValue;
  /** Relative humidity. Only provided in hourly forecasts.  */
  relativeHumidity?: QuantitativeValue;
  /** Wind speed for the period. This property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.  */
  windSpeed?: QuantitativeValue | string;
  /** Peak wind gust for the period. This property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.  */
  windGust?: QuantitativeValue | string | null;
  /** The prevailing direction of the wind for the period, using a 16-point compass. */
  windDirection?: "N" | "NNE" | "NE" | "ENE" | "E" | "ESE" | "SE" | "SSE" | "S" | "SSW" | "SW" | "WSW" | "W" | "WNW" | "NW" | "NNW";
  /** A link to an icon representing the forecast summary. */
  icon?: string;
  /** A brief textual forecast summary for the period. */
  shortForecast?: string;
  /** A detailed textual forecast for the period. */
  detailedForecast?: string;
};

/** An object containing forecast information for a specific time period (generally 12-hour or 1-hour). */
export type Gridpoint12HForecastPeriod = {
  /** Sequential period number. */
  number?: number;
  /** A textual identifier for the period. This value will not be present for hourly forecasts.  */
  name?: string;
  /** The starting time that this forecast period is valid for. */
  startTime?: string;
  /** The ending time that this forecast period is valid for. */
  endTime?: string;
  /** Indicates whether this period is daytime or nighttime. */
  isDaytime?: boolean;
  /** High/low temperature for the period, depending on whether the period is day or night. This property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.  */
  temperature?: QuantitativeValue | number;
  /** The unit of the temperature value (Fahrenheit or Celsius). This property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.  */
  temperatureUnit?: "F" | "C";
  /** If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)  */
  temperatureTrend?: "rising" | "falling";
  /** Probability of precipitation for the period. */
  probabilityOfPrecipitation?: QuantitativeValue;
  /** Wind speed for the period. This property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.  */
  windSpeed?: QuantitativeValue | string;
  /** Peak wind gust for the period. This property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.  */
  windGust?: QuantitativeValue | string | null;
  /** The prevailing direction of the wind for the period, using a 16-point compass. */
  windDirection?: "N" | "NNE" | "NE" | "ENE" | "E" | "ESE" | "SE" | "SSE" | "S" | "SSW" | "SW" | "WSW" | "W" | "WNW" | "NW" | "NNW";
  /** A link to an icon representing the forecast summary. */
  icon?: string;
  /** A brief textual forecast summary for the period. */
  shortForecast?: string;
  /** A detailed textual forecast for the period. */
  detailedForecast?: string;
};

/** Denotes the units used in the textual portions of the forecast. */
export type GridpointForecastUnits = "us" | "si";

export type Gridpoint12HForecastGeoJson = GeoJsonFeature & { properties?: Gridpoint12HForecast };

export type GridpointHourlyForecastGeoJson = GeoJsonFeature & { properties?: GridpointHourlyForecast };

/** A time duration in ISO 8601 format. */
export type Iso8601Duration = string;

/** A time interval in ISO 8601 format. This can be one of:      1. Start and end time     2. Start time and duration     3. Duration and end time The string "NOW" can also be used in place of a start/end time. */
export type Iso8601Interval = string | string | string;

export type JsonLdContext = (unknown)[] | { [key: string]: unknown };

/** Land region code. These correspond to the six NWS regional headquarters: * AR: Alaska Region * CR: Central Region * ER: Eastern Region * PR: Pacific Region * SR: Southern Region * WR: Western Region */
export type LandRegionCode = "AR" | "CR" | "ER" | "PR" | "SR" | "WR";

/** Marine area code as defined in NWS Directive 10-302: * AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean * AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC * GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL * LC: Lake St. Clair * LE: Lake Erie * LH: Lake Huron * LM: Lake Michigan * LO: Lake Ontario * LS: Lake Superior * PH: Central Pacific Ocean including Hawaiian waters * PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska * PM: Western Pacific Ocean including Mariana Island waters * PS: South Central Pacific Ocean including American Samoa waters * PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border * SL: St. Lawrence River above St. Regis */
export type MarineAreaCode = "AM" | "AN" | "GM" | "LC" | "LE" | "LH" | "LM" | "LO" | "LS" | "PH" | "PK" | "PM" | "PS" | "PZ" | "SL";

/** Marine region code. These are groups of marine areas combined. * AL: Alaska waters (PK) * AT: Atlantic Ocean (AM, AN) * GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL) * GM: Gulf of Mexico (GM) * PA: Eastern Pacific Ocean and U.S. West Coast (PZ) * PI: Central and Western Pacific (PH, PM, PS) */
export type MarineRegionCode = "AL" | "AT" | "GL" | "GM" | "PA" | "PI";

/** An object representing a decoded METAR phenomenon string. */
export type MetarPhenomenon = {
  intensity: "light" | "heavy";
  modifier: "patches" | "blowing" | "low_drifting" | "freezing" | "shallow" | "partial" | "showers";
  weather: "fog_mist" | "dust_storm" | "dust" | "drizzle" | "funnel_cloud" | "fog" | "smoke" | "hail" | "snow_pellets" | "haze" | "ice_crystals" | "ice_pellets" | "dust_whirls" | "spray" | "rain" | "sand" | "snow_grains" | "snow" | "squalls" | "sand_storm" | "thunderstorms" | "unknown" | "volcanic_ash";
  rawString: string;
  inVicinity?: boolean;
};

export type MetarSkyCoverage = "OVC" | "BKN" | "SCT" | "FEW" | "SKC" | "CLR" | "VV";

/** Three-letter identifier for a Center Weather Service Unit (CWSU). */
export type NwsCenterWeatherServiceUnitId = "ZAB" | "ZAN" | "ZAU" | "ZBW" | "ZDC" | "ZDV" | "ZFA" | "ZFW" | "ZHU" | "ZID" | "ZJX" | "ZKC" | "ZLA" | "ZLC" | "ZMA" | "ZME" | "ZMP" | "ZNY" | "ZOA" | "ZOB" | "ZSE" | "ZTL";

/** Metadata for an NWS Connect document. */
export type NwsConnectDocumentMetadata = {
  id?: string;
  /** The time when the document becomes active. ISO8601 datetime. */
  startTime?: string;
  /** The time when the document becomes inactive. ISO8601 datetime. */
  endTime?: string;
  /** When the document was last updated. ISO8601 datetime. */
  updateTime?: string;
  /** A short title. */
  title?: string;
  /** A longer description and/or caption. */
  description?: string;
  /** An indicator that a weather story should be emphasized. */
  priority?: boolean;
  /** The URL of the media content for the weather story. */
  download?: string;
};

/** Three-letter identifier for a NWS office. */
export type NwsForecastOfficeId = "AKQ" | "ALY" | "BGM" | "BOX" | "BTV" | "BUF" | "CAE" | "CAR" | "CHS" | "CLE" | "CTP" | "GSP" | "GYX" | "ILM" | "ILN" | "LWX" | "MHX" | "OKX" | "PBZ" | "PHI" | "RAH" | "RLX" | "RNK" | "ABQ" | "AMA" | "BMX" | "BRO" | "CRP" | "EPZ" | "EWX" | "FFC" | "FWD" | "HGX" | "HUN" | "JAN" | "JAX" | "KEY" | "LCH" | "LIX" | "LUB" | "LZK" | "MAF" | "MEG" | "MFL" | "MLB" | "MOB" | "MRX" | "OHX" | "OUN" | "SHV" | "SJT" | "SJU" | "TAE" | "TBW" | "TSA" | "ABR" | "APX" | "ARX" | "BIS" | "BOU" | "CYS" | "DDC" | "DLH" | "DMX" | "DTX" | "DVN" | "EAX" | "FGF" | "FSD" | "GID" | "GJT" | "GLD" | "GRB" | "GRR" | "ICT" | "ILX" | "IND" | "IWX" | "JKL" | "LBF" | "LMK" | "LOT" | "LSX" | "MKX" | "MPX" | "MQT" | "OAX" | "PAH" | "PUB" | "RIW" | "SGF" | "TOP" | "UNR" | "BOI" | "BYZ" | "EKA" | "FGZ" | "GGW" | "HNX" | "LKN" | "LOX" | "MFR" | "MSO" | "MTR" | "OTX" | "PDT" | "PIH" | "PQR" | "PSR" | "REV" | "SEW" | "SGX" | "SLC" | "STO" | "TFX" | "TWC" | "VEF" | "AER" | "AFC" | "AFG" | "AJK" | "ALU" | "GUM" | "HPA" | "HFO" | "PPG" | "PQE" | "PQW" | "STU" | "NH1" | "NH2" | "ONA" | "ONP";

/** Three-letter identifier for NWS National HQ. */
export type NwsNationalHqId = "NWS";

export type NwsOfficeId = NwsForecastOfficeId | NwsRegionalHqId | NwsNationalHqId;

/** Three-letter identifier for a NWS Regional HQ. */
export type NwsRegionalHqId = "ARH" | "CRH" | "ERH" | "PRH" | "SRH" | "WRH";

/** UGC identifier for a NWS forecast zone or county. The first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations). The third letter will be Z for public/fire zone or C for county. */
export type NwsZoneId = string;

export type NwsZoneType = "land" | "marine" | "forecast" | "public" | "coastal" | "offshore" | "fire" | "county";

export type Observation = {
  "@context"?: JsonLdContext;
  geometry?: GeometryString;
  "@id"?: string;
  "@type"?: "wx:ObservationStation";
  elevation?: QuantitativeValue;
  station?: string;
  stationId?: string;
  stationName?: string;
  timestamp?: string;
  rawMessage?: string;
  textDescription?: string;
  icon?: string | null;
  presentWeather?: (MetarPhenomenon)[];
  temperature?: QuantitativeValue;
  dewpoint?: QuantitativeValue;
  windDirection?: QuantitativeValue;
  windSpeed?: QuantitativeValue;
  windGust?: QuantitativeValue;
  barometricPressure?: QuantitativeValue;
  seaLevelPressure?: QuantitativeValue;
  visibility?: QuantitativeValue;
  maxTemperatureLast24Hours?: QuantitativeValue;
  minTemperatureLast24Hours?: QuantitativeValue;
  precipitationLastHour?: QuantitativeValue;
  precipitationLast3Hours?: QuantitativeValue;
  precipitationLast6Hours?: QuantitativeValue;
  relativeHumidity?: QuantitativeValue;
  windChill?: QuantitativeValue;
  heatIndex?: QuantitativeValue;
  cloudLayers?: unknown[] | null;
};

export type ObservationGeoJson = GeoJsonFeature & { properties?: Observation };

export type ObservationCollectionGeoJson = GeoJsonFeatureCollection & { features?: ({ properties?: Observation })[]; pagination?: PaginationInfo };

export type ObservationStation = {
  "@context"?: JsonLdContext;
  geometry?: GeometryString;
  "@id"?: string;
  "@type"?: "wx:ObservationStation";
  elevation?: QuantitativeValue;
  stationIdentifier?: string;
  name?: string;
  timeZone?: string;
  /** A list of data providers from the MADIS system https://madis.ncep.noaa.gov/ for this station. Some data providers have sub-providers. In these cases, there will be two entries in this array: one with only the main provider, and one of the form "mainProvider:subProvider".  */
  dataProviders?: (string)[];
  /** Deprecated; see the "dataProviders" property. */
  provider?: string;
  /** Deprecated; see the "dataProviders" property. */
  subProvider?: string;
  /** A link to the NWS public forecast zone containing this station. */
  forecast?: string;
  /** A link to the NWS county zone containing this station. */
  county?: string;
  /** A link to the NWS fire weather forecast zone containing this station. */
  fireWeatherZone?: string;
  distance?: QuantitativeValue;
  bearing?: QuantitativeValue;
};

export type ObservationStationGeoJson = GeoJsonFeature & { properties?: ObservationStation };

export type ObservationStationCollectionGeoJson = GeoJsonFeatureCollection & { features?: ({ properties?: ObservationStation })[]; observationStations?: (string)[]; pagination?: PaginationInfo };

export type Office = {
  "@context"?: JsonLdContext;
  "@type"?: "GovernmentOrganization";
  "@id"?: string;
  id?: string;
  name?: string;
  address?: { "@type"?: "PostalAddress"; streetAddress?: string; addressLocality?: string; addressRegion?: string; postalCode?: string };
  telephone?: string;
  faxNumber?: string;
  email?: string;
  sameAs?: string;
  nwsRegion?: string;
  parentOrganization?: string;
  responsibleCounties?: (string)[];
  responsibleForecastZones?: (string)[];
  responsibleFireZones?: (string)[];
  approvedObservationStations?: (string)[];
};

export type OfficeBriefing = NwsConnectDocumentMetadata;

export type OfficeHeadline = {
  "@context"?: JsonLdContext;
  "@id"?: string;
  id?: string;
  office?: string;
  important?: boolean;
  issuanceTime?: string;
  link?: string;
  name?: string;
  title?: string;
  summary?: string | null;
  content?: string;
};

export type OfficeHeadlineCollection = {
  "@context": JsonLdContext;
  "@graph": (OfficeHeadline)[];
};

export type OfficeWeatherStory = NwsConnectDocumentMetadata & { altText?: string; order?: number };

export type OfficeWeatherStoryCollection = (OfficeWeatherStory)[];

/** Links for retrieving more data from paged data sets */
export type PaginationInfo = {
  /** A link to the next page of records */
  next: string;
};

export type Point = {
  "@context"?: JsonLdContext;
  geometry?: GeometryString;
  "@id"?: string;
  "@type"?: "wx:Point";
  cwa?: NwsForecastOfficeId;
  /** Whether the specific point is on land or marine */
  type?: "land" | "marine";
  forecastOffice?: string;
  gridId?: NwsForecastOfficeId;
  gridX?: number;
  gridY?: number;
  forecast?: string;
  forecastHourly?: string;
  forecastGridData?: string;
  observationStations?: string;
  relativeLocation?: RelativeLocationGeoJson | RelativeLocationJsonLd;
  forecastZone?: string;
  county?: string;
  fireWeatherZone?: string;
  timeZone?: string;
  radarStation?: string;
  astronomicalData?: AstronomicalData;
  /** NOAA Weather Radio metadata for this point */
  nwr?: { transmitter?: string | null; sameCode?: string; areaBroadcast?: string | null; pointBroadcast?: string | null };
};

export type PointGeoJson = GeoJsonFeature & { properties?: Point };

export type PointString = string;

/** A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue */
export type QuantitativeValue = {
  /** A measured value */
  value?: number | null;
  /** The maximum value of a range of measured values */
  maxValue?: number;
  /** The minimum value of a range of measured values */
  minValue?: number;
  unitCode?: UnitOfMeasure;
  /** For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml  */
  qualityControl?: "Z" | "C" | "S" | "V" | "X" | "Q" | "G" | "B" | "T";
};

export type RegionCode = LandRegionCode | MarineRegionCode;

export type RelativeLocation = {
  city?: string;
  state?: string;
  distance?: QuantitativeValue;
  bearing?: QuantitativeValue;
};

export type RelativeLocationGeoJson = GeoJsonFeature & { properties?: RelativeLocation };

export type RelativeLocationJsonLd = RelativeLocation & { geometry: GeometryString };

export type Sigmet = {
  id?: string;
  issueTime?: string;
  fir?: string | null;
  atsu?: AtsuIdentifier;
  sequence?: string | null;
  phenomenon?: string | null;
  start?: string;
  end?: string;
};

export type SigmetCollectionGeoJson = GeoJsonFeatureCollection & { features?: (SigmetGeoJson)[] };

export type SigmetGeoJson = GeoJsonFeature & { properties?: Sigmet };

export type SigmetSequenceNumber = string;

export type StateTerritoryCode = "AL" | "AK" | "AS" | "AR" | "AZ" | "CA" | "CO" | "CT" | "DE" | "DC" | "FL" | "GA" | "GU" | "HI" | "ID" | "IL" | "IN" | "IA" | "KS" | "KY" | "LA" | "ME" | "MD" | "MA" | "MI" | "MN" | "MS" | "MO" | "MT" | "NE" | "NV" | "NH" | "NJ" | "NM" | "NY" | "NC" | "ND" | "OH" | "OK" | "OR" | "PA" | "PR" | "RI" | "SC" | "SD" | "TN" | "TX" | "UT" | "VT" | "VI" | "VA" | "WA" | "WV" | "WI" | "WY" | "MP" | "PW" | "FM" | "MH";

export type TextProduct = {
  "@context"?: JsonLdContext;
  "@id"?: string;
  id?: string;
  wmoCollectiveId?: string;
  issuingOffice?: string;
  issuanceTime?: string;
  productCode?: string;
  productName?: string;
  productText?: string;
};

export type TextProductCollection = {
  "@context"?: JsonLdContext;
  "@graph"?: (TextProduct)[];
};

export type TextProductTypeCollection = {
  "@context"?: JsonLdContext;
  "@graph"?: ({ productCode: string; productName: string })[];
};

export type TextProductLocationCollection = {
  "@context"?: JsonLdContext;
  locations?: { [key: string]: string | null | undefined };
};

/** A time (in HHMM format). This is always specified in UTC (Zulu) time. */
export type Time = string;

/** A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}". Units with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}. Units with the namespace "nwsUnit" are currently custom and do not align to any standard. Units with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156). Namespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future. */
export type UnitOfMeasure = string;

export type Zone = {
  "@context"?: JsonLdContext;
  geometry?: GeometryString;
  "@id"?: string;
  "@type"?: "wx:Zone";
  id?: NwsZoneId;
  type?: NwsZoneType;
  name?: string;
  effectiveDate?: string;
  expirationDate?: string;
  state?: StateTerritoryCode | "" | null;
  forecastOffice?: string;
  gridIdentifier?: string;
  awipsLocationIdentifier?: string;
  cwa?: (NwsForecastOfficeId)[];
  forecastOffices?: (string)[];
  timeZone?: (string)[];
  observationStations?: (string)[];
  radarStation?: string | null;
};

export type ZoneGeoJson = GeoJsonFeature & { properties?: Zone };

export type ZoneCollectionGeoJson = GeoJsonFeatureCollection & { features?: ({ properties?: Zone })[] };

/** An object representing a zone area forecast. */
export type ZoneForecast = {
  "@context"?: JsonLdContext;
  geometry?: GeometryString;
  /** An API link to the zone this forecast is for. */
  zone?: string;
  /** The time this zone forecast product was published. */
  updated?: string;
  /** An array of forecast periods. */
  periods?: ({ number: number; name: string; detailedForecast: string })[];
};

export type ZoneForecastGeoJson = GeoJsonFeature & { properties?: ZoneForecast };
