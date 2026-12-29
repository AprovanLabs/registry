import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "alerts_query": {
    "accessPath": [
      "alertsQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/alerts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "active",
      "start",
      "end",
      "status",
      "message_type",
      "event",
      "code",
      "area",
      "point",
      "region",
      "region_type",
      "zone",
      "urgency",
      "severity",
      "certainty",
      "limit",
      "cursor"
    ],
    "encodings": {
      "query:status": {
        "explode": false
      },
      "query:message_type": {
        "explode": false
      },
      "query:event": {
        "explode": false
      },
      "query:code": {
        "explode": false
      },
      "query:area": {
        "explode": false
      },
      "query:region": {
        "explode": false
      },
      "query:zone": {
        "explode": false
      },
      "query:urgency": {
        "explode": false
      },
      "query:severity": {
        "explode": false
      },
      "query:certainty": {
        "explode": false
      }
    },
    "description": "Returns all alerts",
    "parameterDescriptions": {
      "active": "List only active alerts (use /alerts/active endpoints instead)",
      "start": "Start time",
      "end": "End time",
      "status": "Status (actual, exercise, system, test, draft)",
      "message_type": "Message type (alert, update, cancel)",
      "event": "Event name",
      "code": "Event code",
      "area": "State/territory code or marine area code\nThis parameter is incompatible with the following parameters: point, region, region_type, zone\n",
      "point": "Point (latitude,longitude)\nThis parameter is incompatible with the following parameters: area, region, region_type, zone\n",
      "region": "Marine region code\nThis parameter is incompatible with the following parameters: area, point, region_type, zone\n",
      "region_type": "Region type (land or marine)\nThis parameter is incompatible with the following parameters: area, point, region, zone\n",
      "zone": "Zone ID (forecast or county)\nThis parameter is incompatible with the following parameters: area, point, region, region_type\n",
      "urgency": "Urgency (immediate, expected, future, past, unknown)",
      "severity": "Severity (extreme, severe, moderate, minor, unknown)",
      "certainty": "Certainty (observed, likely, possible, unlikely, unknown)",
      "limit": "Limit",
      "cursor": "Pagination cursor"
    }
  },
  "alerts_active": {
    "accessPath": [
      "alertsActive"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/alerts/active",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "message_type",
      "event",
      "code",
      "area",
      "point",
      "region",
      "region_type",
      "zone",
      "urgency",
      "severity",
      "certainty"
    ],
    "encodings": {
      "query:status": {
        "explode": false
      },
      "query:message_type": {
        "explode": false
      },
      "query:event": {
        "explode": false
      },
      "query:code": {
        "explode": false
      },
      "query:area": {
        "explode": false
      },
      "query:region": {
        "explode": false
      },
      "query:zone": {
        "explode": false
      },
      "query:urgency": {
        "explode": false
      },
      "query:severity": {
        "explode": false
      },
      "query:certainty": {
        "explode": false
      }
    },
    "description": "Returns all currently active alerts",
    "parameterDescriptions": {
      "status": "Status (actual, exercise, system, test, draft)",
      "message_type": "Message type (alert, update, cancel)",
      "event": "Event name",
      "code": "Event code",
      "area": "State/territory code or marine area code\nThis parameter is incompatible with the following parameters: point, region, region_type, zone\n",
      "point": "Point (latitude,longitude)\nThis parameter is incompatible with the following parameters: area, region, region_type, zone\n",
      "region": "Marine region code\nThis parameter is incompatible with the following parameters: area, point, region_type, zone\n",
      "region_type": "Region type (land or marine)\nThis parameter is incompatible with the following parameters: area, point, region, zone\n",
      "zone": "Zone ID (forecast or county)\nThis parameter is incompatible with the following parameters: area, point, region, region_type\n",
      "urgency": "Urgency (immediate, expected, future, past, unknown)",
      "severity": "Severity (extreme, severe, moderate, minor, unknown)",
      "certainty": "Certainty (observed, likely, possible, unlikely, unknown)"
    }
  },
  "alerts_active_count": {
    "accessPath": [
      "alertsActiveCount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/alerts/active/count",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns info on the number of active alerts"
  },
  "alerts_active_zone": {
    "accessPath": [
      "alertsActiveZone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/alerts/active/zone/{zoneId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zoneId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns active alerts for the given NWS public zone or county",
    "parameterDescriptions": {
      "zoneId": "NWS public zone/county identifier"
    }
  },
  "alerts_active_area": {
    "accessPath": [
      "alertsActiveArea"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/alerts/active/area/{area}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "area"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns active alerts for the given area (state or marine area)",
    "parameterDescriptions": {
      "area": "State/area ID"
    }
  },
  "alerts_active_region": {
    "accessPath": [
      "alertsActiveRegion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/alerts/active/region/{region}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "region"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns active alerts for the given marine region",
    "parameterDescriptions": {
      "region": "Marine region ID"
    }
  },
  "alerts_types": {
    "accessPath": [
      "alertsTypes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/alerts/types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of alert types"
  },
  "alerts_single": {
    "accessPath": [
      "alertsSingle"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/alerts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a specific alert",
    "parameterDescriptions": {
      "id": "Alert identifier"
    }
  },
  "cwsu": {
    "accessPath": [
      "cwsu"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/aviation/cwsus/{cwsuId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "cwsuId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata about a Center Weather Service Unit",
    "parameterDescriptions": {
      "cwsuId": "NWS CWSU ID"
    }
  },
  "cwas": {
    "accessPath": [
      "cwas"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/aviation/cwsus/{cwsuId}/cwas",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "cwsuId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of Center Weather Advisories from a CWSU",
    "parameterDescriptions": {
      "cwsuId": "NWS CWSU ID"
    }
  },
  "cwa": {
    "accessPath": [
      "cwa"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/aviation/cwsus/{cwsuId}/cwas/{date}/{sequence}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "cwsuId",
      "date",
      "sequence"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of Center Weather Advisories from a CWSU",
    "parameterDescriptions": {
      "cwsuId": "NWS CWSU ID",
      "date": "Date (YYYY-MM-DD format)",
      "sequence": "Sequence number"
    }
  },
  "sigmetQuery": {
    "accessPath": [
      "sigmetQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/aviation/sigmets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "date",
      "atsu",
      "sequence"
    ],
    "description": "Returns a list of SIGMET/AIRMETs",
    "parameterDescriptions": {
      "start": "Start time",
      "end": "End time",
      "date": "Date (YYYY-MM-DD format)",
      "atsu": "ATSU identifier",
      "sequence": "SIGMET sequence number"
    }
  },
  "sigmetsByATSU": {
    "accessPath": [
      "sigmetsByAtsu"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/aviation/sigmets/{atsu}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "atsu"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of SIGMET/AIRMETs for the specified ATSU",
    "parameterDescriptions": {
      "atsu": "ATSU identifier"
    }
  },
  "sigmetsByATSUByDate": {
    "accessPath": [
      "sigmetsByAtsuByDate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/aviation/sigmets/{atsu}/{date}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "atsu",
      "date"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date",
    "parameterDescriptions": {
      "atsu": "ATSU identifier",
      "date": "Date (YYYY-MM-DD format)"
    }
  },
  "sigmet": {
    "accessPath": [
      "sigmet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/aviation/sigmets/{atsu}/{date}/{time}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "atsu",
      "date",
      "time"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a specific SIGMET/AIRMET",
    "parameterDescriptions": {
      "atsu": "ATSU identifier",
      "date": "Date (YYYY-MM-DD format)",
      "time": "Time (HHMM format). This time is always specified in UTC (Zulu) time."
    }
  },
  "glossary": {
    "accessPath": [
      "glossary"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/glossary",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns glossary terms"
  },
  "gridpoint": {
    "accessPath": [
      "gridpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/gridpoints/{wfo}/{x},{y}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "wfo",
      "x",
      "y"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns raw numerical forecast data for a 2.5km grid area",
    "parameterDescriptions": {
      "wfo": "Forecast office ID",
      "x": "Forecast grid X coordinate",
      "y": "Forecast grid Y coordinate"
    }
  },
  "gridpoint_forecast": {
    "accessPath": [
      "gridpointForecast"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Feature-Flags"
    ],
    "method": "GET",
    "routeTemplate": "/gridpoints/{wfo}/{x},{y}/forecast",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "wfo",
      "x",
      "y"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "units"
    ],
    "description": "Returns a textual forecast for a 2.5km grid area",
    "parameterDescriptions": {
      "wfo": "Forecast office ID",
      "x": "Forecast grid X coordinate",
      "y": "Forecast grid Y coordinate",
      "Feature-Flags": "Enable future and experimental features (see documentation for more info):\n* forecast_temperature_qv: Represent temperature as QuantitativeValue\n* forecast_wind_speed_qv: Represent wind speed as QuantitativeValue\n",
      "units": "Use US customary or SI (metric) units in textual output"
    }
  },
  "gridpoint_forecast_hourly": {
    "accessPath": [
      "gridpointForecastHourly"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Feature-Flags"
    ],
    "method": "GET",
    "routeTemplate": "/gridpoints/{wfo}/{x},{y}/forecast/hourly",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "wfo",
      "x",
      "y"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "units"
    ],
    "description": "Returns a textual hourly forecast for a 2.5km grid area",
    "parameterDescriptions": {
      "wfo": "Forecast office ID",
      "x": "Forecast grid X coordinate",
      "y": "Forecast grid Y coordinate",
      "Feature-Flags": "Enable future and experimental features (see documentation for more info):\n* forecast_temperature_qv: Represent temperature as QuantitativeValue\n* forecast_wind_speed_qv: Represent wind speed as QuantitativeValue\n",
      "units": "Use US customary or SI (metric) units in textual output"
    }
  },
  "gridpoint_stations": {
    "accessPath": [
      "gridpointStations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/gridpoints/{wfo}/{x},{y}/stations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "wfo",
      "x",
      "y"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit"
    ],
    "description": "Returns a list of approved observation stations",
    "parameterDescriptions": {
      "wfo": "Forecast office ID",
      "x": "Forecast grid X coordinate",
      "y": "Forecast grid Y coordinate",
      "limit": "Limit"
    }
  },
  "gridpoint_stations_marine": {
    "accessPath": [
      "gridpointStationsMarine"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/gridpoints/{wfo}/{x},{y}/stations/marine",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "wfo",
      "x",
      "y"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit"
    ],
    "description": "Returns a list of marine observation stations within 1,000 nautical miles",
    "parameterDescriptions": {
      "wfo": "Forecast office ID",
      "x": "Forecast grid X coordinate",
      "y": "Forecast grid Y coordinate",
      "limit": "Limit"
    }
  },
  "station_observation_list": {
    "accessPath": [
      "stationObservationList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/stations/{stationId}/observations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "cursor",
      "limit"
    ],
    "description": "Returns a list of observations for a given station",
    "parameterDescriptions": {
      "stationId": "Observation station ID",
      "start": "Start time",
      "end": "End time",
      "cursor": "Pagination cursor",
      "limit": "Limit"
    }
  },
  "station_observation_latest": {
    "accessPath": [
      "stationObservationLatest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/stations/{stationId}/observations/latest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "require_qc"
    ],
    "description": "Returns the latest observation for a station",
    "parameterDescriptions": {
      "stationId": "Observation station ID",
      "require_qc": "Require QC"
    }
  },
  "station_observation_time": {
    "accessPath": [
      "stationObservationTime"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/stations/{stationId}/observations/{time}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId",
      "time"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a single observation.",
    "parameterDescriptions": {
      "stationId": "Observation station ID",
      "time": "Timestamp of requested observation"
    }
  },
  "tafs": {
    "accessPath": [
      "tafs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/stations/{stationId}/tafs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns Terminal Aerodrome Forecasts for the specified airport station.",
    "parameterDescriptions": {
      "stationId": "Observation station ID"
    }
  },
  "taf": {
    "accessPath": [
      "taf"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/stations/{stationId}/tafs/{date}/{time}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId",
      "date",
      "time"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a single Terminal Aerodrome Forecast.",
    "parameterDescriptions": {
      "stationId": "Observation station ID",
      "date": "Date (YYYY-MM-DD format)",
      "time": "Time (HHMM format). This time is always specified in UTC (Zulu) time."
    }
  },
  "obs_stations": {
    "accessPath": [
      "obsStations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/stations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "id",
      "state",
      "limit",
      "cursor"
    ],
    "encodings": {
      "query:id": {
        "explode": false
      },
      "query:state": {
        "explode": false
      }
    },
    "description": "Returns a list of observation stations.",
    "parameterDescriptions": {
      "id": "Filter by observation station ID",
      "state": "Filter by state/marine area code",
      "limit": "Limit",
      "cursor": "Pagination cursor"
    }
  },
  "obs_station": {
    "accessPath": [
      "obsStation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/stations/{stationId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata about a given observation station",
    "parameterDescriptions": {
      "stationId": "Observation station ID"
    }
  },
  "office": {
    "accessPath": [
      "office"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/offices/{officeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "officeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata about a NWS forecast office",
    "parameterDescriptions": {
      "officeId": "NWS office ID"
    }
  },
  "office_briefing": {
    "accessPath": [
      "officeBriefing"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/offices/{officeId}/briefing",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "officeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns active briefing for an NWS office",
    "parameterDescriptions": {
      "officeId": "NWS office ID"
    }
  },
  "office_briefing_download_latest": {
    "accessPath": [
      "officeBriefingDownloadLatest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/offices/{officeId}/briefing/download/latest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "officeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns the latest briefing for an office",
    "parameterDescriptions": {
      "officeId": "NWS office ID"
    }
  },
  "office_briefing_download": {
    "accessPath": [
      "officeBriefingDownload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/offices/{officeId}/briefing/download/{briefingId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "officeId",
      "briefingId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a briefing for an office",
    "parameterDescriptions": {
      "officeId": "NWS office ID",
      "briefingId": "."
    }
  },
  "office_headline": {
    "accessPath": [
      "officeHeadline"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/offices/{officeId}/headlines/{headlineId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "officeId",
      "headlineId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a specific news headline for a given NWS office",
    "parameterDescriptions": {
      "officeId": "NWS office ID",
      "headlineId": "Headline record ID"
    }
  },
  "office_headlines": {
    "accessPath": [
      "officeHeadlines"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/offices/{officeId}/headlines",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "officeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of news headlines for a given NWS office",
    "parameterDescriptions": {
      "officeId": "NWS office ID"
    }
  },
  "office_weatherstory": {
    "accessPath": [
      "officeWeatherstory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/offices/{officeId}/weatherstories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "officeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns active weather stories for an NWS office",
    "parameterDescriptions": {
      "officeId": "NWS office ID"
    }
  },
  "office_weatherstory_image": {
    "accessPath": [
      "officeWeatherstoryImage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/offices/{officeId}/weatherstories/download/{imageId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "officeId",
      "imageId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns the image for a weather story",
    "parameterDescriptions": {
      "officeId": "NWS office ID",
      "imageId": "."
    }
  },
  "point": {
    "accessPath": [
      "point"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/points/{latitude},{longitude}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "latitude",
      "longitude"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata about a given latitude/longitude point",
    "parameterDescriptions": {
      "latitude": "Latitude",
      "longitude": "Longitude"
    }
  },
  "point_radio": {
    "accessPath": [
      "pointRadio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/points/{latitude},{longitude}/radio",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "latitude",
      "longitude"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns NOAA Weather Radio broadcast script for a latitude/longitude point",
    "parameterDescriptions": {
      "latitude": "Latitude",
      "longitude": "Longitude"
    }
  },
  "radar_servers": {
    "accessPath": [
      "radarServers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radar/servers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "reportingHost"
    ],
    "description": "Returns a list of radar servers",
    "parameterDescriptions": {
      "reportingHost": "Show records from specific reporting host"
    }
  },
  "radar_server": {
    "accessPath": [
      "radarServer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radar/servers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "reportingHost"
    ],
    "description": "Returns metadata about a given radar server",
    "parameterDescriptions": {
      "id": "Server ID",
      "reportingHost": "Show records from specific reporting host"
    }
  },
  "radar_spgds": {
    "accessPath": [
      "radarSpgds"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radar/spgds",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "published"
    ],
    "description": "Returns a list of radar spgds",
    "parameterDescriptions": {
      "published": "Range for publish time"
    }
  },
  "radar_stations": {
    "accessPath": [
      "radarStations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radar/stations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "stationType",
      "reportingHost",
      "host"
    ],
    "encodings": {
      "query:stationType": {
        "explode": false
      }
    },
    "description": "Returns a list of radar stations",
    "parameterDescriptions": {
      "stationType": "Limit results to a specific station type or types",
      "reportingHost": "Show RDA and latency info from specific reporting host",
      "host": "Show latency info from specific LDM host"
    }
  },
  "radar_station": {
    "accessPath": [
      "radarStation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radar/stations/{stationId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "reportingHost",
      "host"
    ],
    "description": "Returns metadata about a given radar station",
    "parameterDescriptions": {
      "stationId": "Radar station ID",
      "reportingHost": "Show RDA and latency info from specific reporting host",
      "host": "Show latency info from specific LDM host"
    }
  },
  "radar_station_alarms": {
    "accessPath": [
      "radarStationAlarms"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radar/stations/{stationId}/alarms",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata about a given radar station alarms",
    "parameterDescriptions": {
      "stationId": "Radar station ID"
    }
  },
  "radar_queue": {
    "accessPath": [
      "radarQueue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radar/queues/{host}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "host"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "arrived",
      "created",
      "published",
      "station",
      "type",
      "feed",
      "resolution"
    ],
    "description": "Returns metadata about a given radar queue",
    "parameterDescriptions": {
      "host": "LDM host",
      "limit": "Record limit",
      "arrived": "Range for arrival time",
      "created": "Range for creation time",
      "published": "Range for publish time",
      "station": "Station identifier",
      "type": "Record type",
      "feed": "Originating product feed",
      "resolution": "Resolution version"
    }
  },
  "radar_profiler": {
    "accessPath": [
      "radarProfiler"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radar/profilers/{stationId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "stationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "time",
      "interval"
    ],
    "description": "Returns metadata about a given radar wind profiler",
    "parameterDescriptions": {
      "stationId": "Profiler station ID",
      "time": "Time interval",
      "interval": "Averaging interval"
    }
  },
  "transmitters": {
    "accessPath": [
      "transmitters"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radio",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Returns a collection of transmitters",
    "parameterDescriptions": {
      "cursor": "Pagination cursor"
    }
  },
  "transmitter": {
    "accessPath": [
      "transmitter"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radio/{callSign}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "callSign"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a single transmitter",
    "parameterDescriptions": {
      "callSign": "The call sign identifier for a NOAA transmitter station."
    }
  },
  "area_radio": {
    "accessPath": [
      "areaRadio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/radio/{callSign}/broadcast",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "callSign"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns NOAA Weather Radio broadcast script for a transmitter",
    "parameterDescriptions": {
      "callSign": "The call sign identifier for a NOAA transmitter station."
    }
  },
  "products_query": {
    "accessPath": [
      "productsQuery"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "location",
      "start",
      "end",
      "office",
      "wmoid",
      "type",
      "limit"
    ],
    "encodings": {
      "query:location": {
        "explode": false
      },
      "query:office": {
        "explode": false
      },
      "query:wmoid": {
        "explode": false
      },
      "query:type": {
        "explode": false
      }
    },
    "description": "Returns a list of text products",
    "parameterDescriptions": {
      "location": "Location id",
      "start": "Start time",
      "end": "End time",
      "office": "Issuing office",
      "wmoid": "WMO id code",
      "type": "Product code",
      "limit": "Limit"
    }
  },
  "product_locations": {
    "accessPath": [
      "productLocations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products/locations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of valid text product issuance locations"
  },
  "product_types": {
    "accessPath": [
      "productTypes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products/types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of valid text product types and codes"
  },
  "product": {
    "accessPath": [
      "product"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products/{productId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "productId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a specific text product",
    "parameterDescriptions": {
      "productId": "."
    }
  },
  "products_type": {
    "accessPath": [
      "productsType"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products/types/{typeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "typeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of text products of a given type",
    "parameterDescriptions": {
      "typeId": "."
    }
  },
  "products_type_locations": {
    "accessPath": [
      "productsTypeLocations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products/types/{typeId}/locations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "typeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of valid text product issuance locations for a given product type",
    "parameterDescriptions": {
      "typeId": "."
    }
  },
  "location_products": {
    "accessPath": [
      "locationProducts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products/locations/{locationId}/types",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "locationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of valid text product types for a given issuance location",
    "parameterDescriptions": {
      "locationId": "."
    }
  },
  "products_type_location": {
    "accessPath": [
      "productsTypeLocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products/types/{typeId}/locations/{locationId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "typeId",
      "locationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns a list of text products of a given type for a given issuance location",
    "parameterDescriptions": {
      "typeId": ".",
      "locationId": "."
    }
  },
  "latest_product_type_location": {
    "accessPath": [
      "latestProductTypeLocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/products/types/{typeId}/locations/{locationId}/latest",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "typeId",
      "locationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns latest text products of a given type for a given issuance location with product text",
    "parameterDescriptions": {
      "typeId": ".",
      "locationId": "."
    }
  },
  "zone_list": {
    "accessPath": [
      "zoneList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/zones",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "id",
      "area",
      "region",
      "type",
      "point",
      "include_geometry",
      "limit",
      "effective"
    ],
    "encodings": {
      "query:id": {
        "explode": false
      },
      "query:area": {
        "explode": false
      },
      "query:region": {
        "explode": false
      },
      "query:type": {
        "explode": false
      }
    },
    "description": "Returns a list of zones",
    "parameterDescriptions": {
      "id": "Zone ID (forecast or county)",
      "area": "State/marine area code",
      "region": "Region code",
      "type": "Zone type",
      "point": "Point (latitude,longitude)",
      "include_geometry": "Include geometry in results (true/false)",
      "limit": "Limit",
      "effective": "Effective date/time"
    }
  },
  "zone_list_type": {
    "accessPath": [
      "zoneListType"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/zones/{type}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "type"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "id",
      "area",
      "region",
      "type",
      "point",
      "include_geometry",
      "limit",
      "effective"
    ],
    "argumentNames": {
      "query:type": "queryType"
    },
    "encodings": {
      "query:id": {
        "explode": false
      },
      "query:area": {
        "explode": false
      },
      "query:region": {
        "explode": false
      },
      "query:type": {
        "explode": false
      }
    },
    "description": "Returns a list of zones of a given type",
    "parameterDescriptions": {
      "type": "Zone type",
      "id": "Zone ID (forecast or county)",
      "area": "State/marine area code",
      "region": "Region code",
      "point": "Point (latitude,longitude)",
      "include_geometry": "Include geometry in results (true/false)",
      "limit": "Limit",
      "effective": "Effective date/time"
    }
  },
  "zone": {
    "accessPath": [
      "zone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/zones/{type}/{zoneId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "type",
      "zoneId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "effective"
    ],
    "description": "Returns metadata about a given zone",
    "parameterDescriptions": {
      "type": "Zone type",
      "zoneId": "NWS public zone/county identifier",
      "effective": "Effective date/time"
    }
  },
  "zone_forecast": {
    "accessPath": [
      "zoneForecast"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/zones/{type}/{zoneId}/forecast",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "type",
      "zoneId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns the current zone forecast for a given zone",
    "parameterDescriptions": {
      "type": "Zone type",
      "zoneId": "NWS public zone/county identifier"
    }
  },
  "transmitter_zone": {
    "accessPath": [
      "transmitterZone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/zones/{type}/{zoneId}/radio",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "type",
      "zoneId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns transmitter object for a given zone",
    "parameterDescriptions": {
      "type": "Must be value 'county'.",
      "zoneId": "NWS public zone/county identifier"
    }
  },
  "zone_obs": {
    "accessPath": [
      "zoneObs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/zones/forecast/{zoneId}/observations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zoneId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "limit"
    ],
    "description": "Returns a list of observations for a given zone",
    "parameterDescriptions": {
      "zoneId": "NWS public zone/county identifier",
      "start": "Start date/time",
      "end": "End date/time",
      "limit": "Limit"
    }
  },
  "zone_stations": {
    "accessPath": [
      "zoneStations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/zones/forecast/{zoneId}/stations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zoneId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "Returns a list of observation stations for a given zone. Origin responses include Edge-Cache-Tag with nwsapi-zones; Akamai may hide it from clients.",
    "parameterDescriptions": {
      "zoneId": "NWS public zone/county identifier",
      "limit": "Limit",
      "cursor": "Pagination cursor"
    }
  },
  "zone_stations_marine": {
    "accessPath": [
      "zoneStationsMarine"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/zones/forecast/{zoneId}/stations/marine",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "zoneId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "Returns a list of marine observation stations for a given zone. Origin responses include Edge-Cache-Tag with nwsapi-zones; Akamai may hide it from clients.",
    "parameterDescriptions": {
      "zoneId": "NWS public zone/county identifier",
      "limit": "Limit",
      "cursor": "Pagination cursor"
    }
  }
} satisfies ToolRuntimeMetadataMap;
