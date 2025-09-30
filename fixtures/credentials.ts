import { faker } from '@faker-js/faker';


export const creds  = {

  username: "JohnWick",
  password: "z7#qB9~itcg!",
  randomFirstName: faker.person.firstName(),
  randomLastName: faker.person.lastName(),
  randomEmail: faker.internet.email(),
  randomCompanyName: faker.company.name(),
  randomLocation: faker.location.city(),
  randomIrsNickName: faker.helpers.slugify(faker.person.firstName()),
  randomUsername: faker.internet.username(),
  randomPassword: faker.internet.password({length: 20, memorable: false, pattern: /[A-Za-z0-9]/}),
  invalidUsername: faker.string.symbol(8),
  invalidPassword: faker.internet.password({length: 7, memorable: false, pattern: /[A-Za-z0-9]/}),
  invalidFirstName: faker.string.symbol(5),
  invalidLastName: faker.string.symbol(5),
  invalidEmail: faker.string.symbol(8),
}