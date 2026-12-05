# Tests Postman (Body > raw > JSON)

1) POST http://localhost:3000/api/users  -> 201
{ "name": "Aya Ben Salah", "email": "aya@polytechnique.tn", "age": 22, "role": "admin" }

2) POST http://localhost:3000/api/users  -> 400
{ "name": "Test Invalide", "email": "adresse_sans_arobase", "age": 2 }

3) POST http://localhost:3000/api/articles  -> 201 (remplacer authorId par le _id du test 1)
{ "title": "Maitriser MongoDB & Mongoose", "content": "L'ODM Mongoose simplifie la validation et les relations NoSQL.", "authorId": "COLLE_ICI_LID" }

4) POST http://localhost:3000/api/users (meme corps que le test 1) -> 409

5) GET http://localhost:3000/api/articles -> 200 (auteur peuple)

6) Ctrl+C, relancer npm run dev, refaire le GET -> donnees toujours presentes

7) GET http://localhost:3000/api/articles/abc -> 400 (CastError)

8) DELETE http://localhost:3000/api/users/<_id de Aya> -> 400 (a un article)

9) POST http://localhost:3000/api/users -> 400
{ "name": "Test Phone", "email": "phone@test.tn", "phone": "123" }
