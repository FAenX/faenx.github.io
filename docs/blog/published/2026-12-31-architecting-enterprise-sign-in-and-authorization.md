---
title: "Architecting Enterprise Sign-In and Authorization"
date: "2026-12-31"
domain: "platform-engineering"
kind: "guide"
description: "How to architect enterprise sign-in through the identity provider a customer already runs, and how a role change reaches an application with no manual step."
keywords: ["openID connect", "enterprise sign-in", "identity brokering", "authorization design", "role mapping", "single sign-out", "platform engineering"]
draft: false
---

> Draft date: 2026-12-31
> Kind: guide
> Domain: Platform Engineering
> Status: Draft in `docs/blog/drafts/`; the frontmatter above is for the published copy

A customer's IT lead asks two things before they will move their staff onto your product. Can people sign in with the accounts they already have, under the password and multi-factor rules your company already enforces? And when someone changes role or leaves, will their access follow without anyone on our side or theirs editing a list? This guide is the architecture that answers both. By the end you can draw the parts, say what each one vouches for, and show the path a role change takes to reach an application.

## Who vouches for what

Five parties take part, and each one asserts a different thing.

| Party | It asserts | It never sees | The platform trusts it for |
|---|---|---|---|
| The employee | Nothing but a work address and a sign-in | The application's permissions | Itself |
| The customer's identity provider | Who signed in, the address they signed in under, and the roles the customer assigns | The application's data, and any platform password, because there is none | Identities at the customer's own address domains |
| The platform's identity broker | That it checked the provider's signed reply and mapped the roles | The employee's password at the provider | The tokens it issues |
| The platform account | A stable local identity for the person | The provider's credentials | Nothing; it is stored data |
| The application | Nothing | The provider, the broker's keys, or a role table | The broker's signature on a token |

The line that matters most is between the provider and the broker. The provider vouches for an event: this person authenticated here, at this time, with these attributes. OpenID Connect defines the ID token as a security token containing claims about the authentication of an end-user (OpenID Connect Core 1.0, section 2). That is the whole of the vouch. A role the customer assigns is an attribute the provider reports. It becomes a permission only when the broker, following a rule the platform owner wrote, turns it into one.

Two rules from the standard keep this line clean.

First, the only stable identifier for a person is the issuer together with the subject, because the subject must be unique and never reassigned within one issuer, and no other claim carries that guarantee across issuers (section 5.7). So the platform account is linked to the provider's identifier for that issuer, never to an address typed as a string.

Second, an address is verified only by whom issued it. The scope value `email` returns the address and a flag saying whether the provider verified it (section 5.4). The platform trusts that flag only when the address belongs to a domain the customer has proven it owns. An address at any other domain is a claim, not an identity.

## The likely wrong turn

The intuitive shortcut is to take the roles from the token and use them as permissions. A role called `admin` arrives in the token, so the application treats the holder as an administrator.

That hands the platform's permission model to every customer's directory administrator. Anyone who can assign a role in their own directory can grant a platform permission, including one the platform never intended to offer. The same name means different things at different customers. And the token is now a contract between two systems that never agreed on one.

The second shortcut is to copy the roles into the application's database at sign-in and keep them there. It works on the day of sign-in. It stops working the day a role is removed, because the application now holds a copy that nobody updates. Someone has to remember to update it, which is the manual step the customer asked us to remove.

The architecture below avoids both. Roles from the customer are mapped by a rule the platform owner writes, an unmapped role grants nothing, and applications read permissions from each token instead of keeping them.

## The integration, step by step

### 1. Register the customer

The customer gives the platform one address: the location of its provider's discovery document. From it the broker reads the provider's issuer, its authorization and token endpoints, and the address of its public signing keys. The broker checks the issuer in the document against the issuer it was configured with, and stops if they differ.

The customer registers the platform as a client, with the redirect address the broker will use and the scopes `openid`, `profile` and `email` (section 5.4). The client secret is read from the platform's vault at sign-in time and is never written into configuration.

If the verification fails: the broker refuses the configuration and the customer's domain is not routed. No partial registration exists.

### 2. Route by address domain

The customer proves ownership of each address domain it uses. The broker ties those domains to the customer's provider. On the sign-in page, anyone who types an address at one of those domains is sent straight to that customer's provider, which stays off the list of providers offered to everyone else.

If a domain is not registered: the sign-in page offers the platform's own account sign-in and the employee does not reach the wrong customer's provider.

### 3. Send the sign-in request

The broker sends the employee's browser to the provider with an authorization code request that uses a proof key for the code exchange (RFC 7636; required for clients that cannot keep a secret, and recommended for the rest in the OAuth 2.0 Security Best Current Practice, RFC 9700). The request carries three values the broker generates:

- A **state** value, bound to the browser, which ties the reply to this request and blocks a forged callback (section 3.1.2.1).
- A **nonce** value, which the provider must return inside the ID token (section 3.1.2.1).
- A record of the pending sign-in, kept for ten minutes. After that the reply is refused and the employee starts again.

The employee authenticates at the provider under the customer's own rules, including any multi-factor requirement the customer enforces.

If the reply arrives late, with the wrong state, or without the nonce: the broker rejects it and signs nobody in.

### 4. Check the reply

The provider sends the browser back with a one-use code. The broker exchanges the code over a direct back-channel request to the token endpoint (section 3.1.3.1) and then validates the ID token as the standard lists (section 3.1.3.7):

- The issuer is an exact match for the configured issuer.
- The audience contains the platform's client identifier.
- The signature is valid, made with a key the provider published, using the one algorithm the platform accepts.
- The current time is before the expiry time, and the issue time is close to now.
- The nonce matches the value the broker sent.

If any check fails: the token is refused with a specific reason, and the sign-in does not continue. The broker fails closed. An issuer outside the list allowed for its environment is refused even if the token is otherwise valid.

### 5. Create the platform account at first sign-in

On the employee's first successful sign-in, the broker creates a platform account with the verified address and no password. There is nothing to copy from the customer, and the account cannot be used to sign in without the customer's provider.

On every later sign-in the broker takes the employee's current details from the provider again, so a changed name or role replaces what it held before. The broker keeps no token from the provider.

If the employee is removed at the provider: the next sign-in fails at the provider, and the platform account stays but cannot be used. Section "Authorization" covers what happens to an open session.

### 6. Issue tokens to applications

The broker is now the platform's own provider for applications. It issues tokens that carry the employee's platform identifier, the issuer, and the employee's current permissions, each valid for five minutes. An application validates a token the same way the broker validated the provider's: published keys, the one accepted algorithm, an exact issuer from the list for its environment, its own audience, and the expiry time.

The browser session ends after thirty minutes with no activity, or after ten hours in total. When the broker ends a session, it notifies every application of that session, using the back-channel logout defined in OpenID Connect Back-Channel Logout 1.0, and each application signs the user out.

![The application, the identity broker and the platform account inside the platform boundary, and the employee and the customer's identity provider inside the customer boundary: the broker sends the sign-in to the provider, the provider vouches for the employee, the broker creates the account at first sign-in with no password, the token carries the user's current permissions to the application, which reads each token and grants access on a match and refuses otherwise](/blog/diagrams/article-enterprise-sign-in.svg)

## Authorization

Authorization is the part the provider cannot do for you. It knows the employee's roles. It has no idea what those roles should allow inside your application. The platform decides that, in three pieces.

**A mapping per customer.** Each customer has a rule that turns its roles into platform permissions. `finance-administrator` at one customer maps to the permission to approve payments; at another, the same role may map to nothing. An unmapped role grants nothing. The mapping is written by the platform owner, reviewed like code, and versioned, because it is the one place where a customer's data becomes a platform permission.

**Permissions in the token.** The broker places the mapped permissions in each token it issues. The application reads them on every request and keeps no role table. If a permission is in the token and the application's rule allows the action, the request proceeds. Otherwise the request is refused. There is no copy to go stale.

**One manual grant.** Platform administrator rights are never mapped from a customer's roles. An operator grants them by a command against a named person, and the grant is audited. This is the only permission in the system that requires a person to act, and it is deliberate: a customer's directory administrator must not be able to appoint a platform administrator.

### How a role change reaches the application

The path has four parts. The first happens at the customer; the platform carries the rest without a person in between.

1. **The change happens at the customer.** A role is added or removed in the customer's directory.
2. **The broker is told.** Either the customer's directory pushes the change to the broker, or the broker takes the current roles at the employee's next sign-in. Either way nobody types the change into the platform.
3. **The role is mapped.** The broker applies the customer's mapping and the token issued next carries the new permissions. For an ordinary change, that is the end: the application reads the new token within five minutes.
4. **A high-risk removal ends the session.** When a removed role is marked as high risk, the broker ends the session at once. Every application of that session is told to sign the user out, so the removed permission is gone before the next token would have arrived. A departure is handled the same way: the directory pushes it, and the session ends.

![Two routes from a role change in the customer's directory. An ordinary change: the broker is told by a push or at sign-in, maps the role to a permission, and the next token carries the change to the application, which grants access on a match and refuses otherwise. A high-risk removal or a departure: the broker ends the session at once and every application of that session signs out](/blog/diagrams/article-role-change.svg)

Tell the customer two timings up front: an ordinary change reaches the application with the next token, within five minutes; a high-risk removal or a departure takes effect when the broker ends the session, which is immediate once the broker knows.

## Where this comes from

The platform described here is the one I architected for a multi-tenant platform. Running today: domain routing to each customer's provider, a provider configured from its discovery document with the current details taken again at every sign-in and no provider token kept, accounts created at first sign-in with no password, tokens carrying the user's organization memberships every five minutes, applications that read each token and keep no role table, and single sign-out to every application. The mapping of customer roles to permissions, the push from a customer's directory, and the session end on a high-risk removal are the parts of this design that are not yet in the running system; they are the design I would add to complete the path.

## Limits and failure modes

- **The provider's outage is your lockout.** If the customer's provider is unavailable, nobody from that customer can sign in. Provide an operator account, held by the platform, whose use is audited, for that day.
- **An ordinary removal waits for the next token.** Up to five minutes pass between a change and the token that carries it. Mark the roles for which that is too long.
- **The provider's rules are outside the platform's control.** Whether a customer requires multi-factor authentication is its decision. Request the authentication context claim if the application needs to know it, and refuse sensitive actions when it is missing.
- **Address domains are trust.** A domain routed to the wrong provider sends a customer's staff to the wrong sign-in. Verify ownership before routing, and re-verify on change.
- **Issuer and endpoint changes are incidents.** A change to the provider's address or its signing keys breaks every application at once. Roll them out with both old and new values accepted for a transition period, and keep the old keys available until every token signed with them has expired.
- **A directory push must itself be authenticated.** The endpoint that receives joiners and leavers from a customer is an entry point for any customer to alter another's staff. Authenticate the pushing directory per customer and accept only its own users.
- **Agents and services are not employees.** A machine that calls the application has no provider sign-in. Give it its own short-lived credential, scoped to one task, and never a session.

## Before you call it ready

- [ ] An address at a domain the customer has not proven routes to the platform's own sign-in, not to a provider.
- [ ] A token from an issuer not on the environment's list is refused, even with a valid signature.
- [ ] A token signed with an algorithm other than the one accepted is refused.
- [ ] A callback with a stale state, a missing nonce, or a code reused a second time is refused.
- [ ] An unmapped customer role grants nothing in any application.
- [ ] A removed ordinary role is absent from the token issued five minutes later.
- [ ] A high-risk removal ends the session and every application signs the user out.
- [ ] No application holds a table of user roles.
- [ ] A customer's directory administrator cannot grant a platform administrator right.
- [ ] An operator account for a provider outage exists, and its use is logged.
