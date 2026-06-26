import {test, expect} from '@playwright/test'
test.describe.parallel("API Testing", () => {
    const baseUrl='https://api.restful-api.dev'
    test.only("Simple API Test - Assert Response Status" , async({ request }) => {
        const response = await request.get(`${baseUrl}/objects/2`)
        expect(response.status()).toBe(200)
        const responseBody = JSON.parse(await response.text())
        console.log(responseBody)
        expect(responseBody.id).toBe('2')
        expect(responseBody.name).toContain('Apple iPhone 12 Mini, 256GB, Blue')
    }
    )

    test("Post request - create new object" , async({ request }) => {
        const response = await request.post(`${baseUrl}/objects`,{
            "data": {
                "id": 2000,
                "name": 'Test',
                data: { 'Strap Colour': 'Elderberry', 'Case Size': '41mm' }
              }
        }
        )
        expect(response.status()).toBe(200)
        const responseBody = JSON.parse(await response.text())
        console.log(responseBody)
    }
    )

    test("Put request - Update an object" , async({ request }) => {
        const response = await request.put(`${baseUrl}/objects/7`,{
            "data": {
                "year": 2019,
                "price": 2049.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB",
                "color": "silver"
              }
        }
        )

        const responseBody = JSON.parse(await response.text())
        expect(response.status()).toBe(200)
        expect(responseBody.year).toBe('2019')
        expect(responseBody.UpdatedAt).toBeTruthy
       
   
    }
    )
    test("Delete request - Delete an object" , async({ request }) => {
        const response = await request.delete(`${baseUrl}/objects/6`)
        expect(response.status()).toBe(204) 
        }
        )
    }
    )


