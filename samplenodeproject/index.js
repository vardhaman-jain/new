const crypto = require('crypto');
const key = '4f7e7698fb1943ec8f0882f7dfb37a250542f988bc3a4729b308736333c374e8fa41b753a5164d9d95e21e0f2c912ad8e5591f723e6647fd838a3b49f1f3ca4f0212e8027aed4ba6ae3d40ab8d185bafb7c8cb31401940c6a93839614356d96d94a41d4990ab4286b0eedd583ecd12b6e0914e59561f4bd6b8df1c8620c7e802';

function getHash(params) {
    // console.log("params", params)
    var signed_field_names = params.signed_field_names.split(",");
    var newStr = [];
    for (var i = 0; i < signed_field_names.length; i++) {
        newStr.push(`${signed_field_names[i]}=${params[signed_field_names[i]]}`)
    }
    newStr = newStr.toString();
    console.log("******STR*******");

    console.log("newStr", newStr);
    let result = crypto.createHmac('sha256', "key").update(newStr).digest("base64");
    return result;
};

var data = {
    "merchant_defined_data1": "260954018274",
    "amount": "1",
    "access_key": "a02ef253bb9134be87dc5d78473978c9",
    "profile_id": "AC09CBFC-48EF-42FD-89E7-ADC48173C282",
    "transaction_uuid": "6249889d0c72c",
    "signed_field_names": "access_key,profile_id,transaction_uuid,signed_field_names,unsigned_field_names,signed_date_time,locale,transaction_type,reference_number,amount,currency,merchant_defined_data1",
    "unsigned_field_names" : "",
    "signed_date_time": "2022-04-10T11:46:49Z",
    "locale" : "en",
    "transaction_type": "sale",
    "reference_number" : "zamtel20220403124328873",
    "currency": "ZMW",
}

var result = getHash(data);
console.log("******SIGNATURE*******");
console.log(result);