var mysql=require('mysql2');
var util=require('util');

var conn=mysql.createConnection({
    host:'bqwcltv0gzr6wwpex9dk-mysql.services.clever-cloud.com',
    user:'ucbbsgjydl4zrhdz',
    password:'jYfCzv5fzHvRBu6Twl4e',
    database:'bqwcltv0gzr6wwpex9dk'
});

var exe1=util.promisify(conn.query).bind(conn);

module.exports=exe1;
