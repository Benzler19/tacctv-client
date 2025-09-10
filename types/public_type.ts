export interface Device {
  id: number;
  uuid: string;
  device_name: string;
  device_ip: string;
  device_mac: string;
  device_id: string;
  device_rssi: string;
  device_type: number;
  device_temp: number | null;
  batt_power: number;
  batt_current: number;
  batt_voltage: number;
  pea_power: any;
  pea_current: any;
  pea_voltage: any;
  cam_power: any;
  cam_current: any;
  cam_voltage: any;
  longitude: any;
  latitude: any;
  createdAt: string;
  updatedAt: string;
  site_name: string;
  site_tables:SiteTable[];
  site_table:SiteTable;
  Device_history_table: Devicehistory;
  Issue_type_table: IssueTypeTable;
  updatedate:string;
  device_from:string;
  
}

export interface Devicehistory {
  id: number;
  device_table_uuid: number;
  device_temp: number | null;
  batt_power: number;
  batt_current: number;
  batt_voltage: number;
  pea_power: any;
  pea_current: any;
  pea_voltage: any;
  cam_power: any;
  cam_current: any;
  cam_voltage: any;
  createdAt: string;
  updatedAt: string;
  Device_table: Device;

}

export interface ProvinceItem {
  id: string;
  code: string;
  name: string;
}
export interface DistrinctItem {
  id: string;
  code: string;
  name_th: string;
  name_en: string;
  province_id: string;
}
export interface SubDistrinctItem {
  id: string;
  zip_code: number;
  name_th: string;
  name_en: string;
  district_id: string;
}

export interface SiteItem {
  createdAt: string;
  id: number;
  site_code: string;
  site_name: string;
  updatedAt: string;
}
export interface Address {
  address_table_uuid: string;
  address_info: string;
  province_table_uuid: number;
  district_table_uuid: number;
  sub_district_table_uuid: number;
  ref_uuid?: string;
  ref_type: any;
  site_tables: SiteTable[];
  province: any;
  district: any;
  subdistrict: any;
}

export interface SiteTable {
  id: number
  site_name: string
  site_code: string
  longitude: string
  latitude: string
  createdAt: string
  updatedAt: string
  Addresses: Address[]
}
// export interface Province {
//   id: number
//   code: string
//   name: string
// }
// export interface District {
//   id: number
//   code: string
//   name_th: string
//   name_en: string
//   province_id: number
// }

// export interface Subdistrict {
//   id: number
//   zip_code: number
//   name_th: string
//   name_en: string
//   district_id: number
// }

export interface Site {
  id: number;
  site_name: string;
  site_code: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteHasDevice {
  id: number;
  site_name: string;
  site_code: string;
  createdAt: string;
  updatedAt: string;
  Device_tables: Device[];
}

export interface User {
  id: string;
  firstname: string;
  lastname: string;
  username: string;
  token: any;
  email: string;
  telephone: string;
  createdAt: string;
  updatedAt: string;
}

export interface IssueHistoryTable {
  issue_history_table_uuid: string
  issue_type_table_uuid: string
  device_history_table_uuid: any
  site_table_uuid: any
  description: string;
  device_table_uuid: string
  Issue_type_table: IssueTypeTable
  status:string
  Device: Device
  site_table:SiteTable
  Device_history_table:Devicehistory
  updatedate:string
  updateby:string
}

export interface IssueTypeTable {
  issue_type_table_uuid: string
  issue_name: string
  issue_code: string
}


export interface history_has {
  issue_history_table_uuid: string
  issue_type_table_uuid: string
  device_history_table_uuid: any
  site_table_uuid: number
  description: any
  device_table_uuid: number
  Issue_type_table: IssueTypeTable
  Device_table: Device
  site_table: SiteTable
  site_tables: SiteTable[]
  status:string
}

// type test = history_has & {
//   id: number
// } 
