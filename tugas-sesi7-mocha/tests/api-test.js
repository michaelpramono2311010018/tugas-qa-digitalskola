const fetch = require('node-fetch');
const chai = require('chai');
const expect = chai.expect;
const chaiJsonSchema = require('chai-json-schema');

// Import Schema yang sudah dibuat
const getUserSchema = require('../schemas/get-user-schema');
const postUserSchema = require('../schemas/post-user-schema');

// Mengaktifkan plugin chai-json-schema
chai.use(chaiJsonSchema);

describe('API Automation Testing - JSONPlaceholder', function() {
    // Tambahkan timeout menjadi lebih besar
    this.timeout(10000); 

    it('Test Case 1: GET - Single Data', async function() {
        // 1. Hit API GET ke JSONPlaceholder
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        // 2. Ubah response ke JSON
        const responseData = await response.json();
        
        // Debugging: Menampilkan respon error di terminal jika status bukan 200
        if(response.status !== 200) {
            console.log("Respon API GET Error:", responseData);
        }

        // 3. Assertion: Validasi Status Code harus 200 OK
        expect(response.status).to.equal(200);

        // 4. Assertion: Validasi JSON Schema
        expect(responseData).to.be.jsonSchema(getUserSchema);
        
        // (Opsional) Validasi data spesifik
        expect(responseData.id).to.equal(1);
    });

    it('Test Case 2: POST - Create New Data', async function() {
        // Data payload yang akan dikirim
        const payload = {
            "title": "QA Automation Test",
            "body": "Belajar Mocha dan Node Fetch",
            "userId": 1
        };

        // 1. Hit API POST ke JSONPlaceholder
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        // 2. Ubah response ke JSON
        const responseData = await response.json();

        // Debugging: Menampilkan respon error di terminal jika status bukan 201
        if(response.status !== 201) {
            console.log("Respon API POST Error:", responseData);
        }

        // 3. Assertion: Validasi Status Code harus 201 Created
        expect(response.status).to.equal(201);

        // 4. Assertion: Validasi JSON Schema
        expect(responseData).to.be.jsonSchema(postUserSchema);

        // (Opsional) Validasi data respon sesuai dengan yang dikirim
        expect(responseData.title).to.equal(payload.title);
        expect(responseData.body).to.equal(payload.body);
    });
});