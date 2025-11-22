# RBAC - Role Based Access Control

payload has a built in RBAC system.
like youve expected something else? 😁

dont worry about the implementation details, just use the current pattern that are all over the codebase(collections, globals).

just know project has 5 types of users(more detailed version in `Notion -> HQ -> Document Hub`):

- `developer`: can do anything
- `super-admin`: can do anything minus a few small thing that are only needed by developers
- `admin-l2`, `admin-l1`: think them as site editors, customer support.
- `user-l2`: to use featuer 2 and 3: special offers (اتاق معاملات) and online form (فرم سفارش آنلاین)
- `user-l1`: to use featuer 1: preoder/پیش فاکتور

(L referes to level of access. L2 has more access than L1)

(additional editor admin for different sections maybe needed based on final buyer needs. but just these 5 types for now)

(also the philosophy of the access control is like linux groups philosophy. if your familiar with it. it's like for example if super admins needs to do the operations that userL1 can do, then she `might` have to have the role of userL1 in their roles too(every group(role) can have certain type of tasks and to be able to do the task you must be in that group))
