console.log("notes page is loaded");

var age = 24;

const addnumber = function(a, b){
    return a+b;
}

module.exports = {
    age,   //export is liye kiya kyu ki server ye server.js me assicble nhi tha lekin ab ho jaiga
    addnumber
}

