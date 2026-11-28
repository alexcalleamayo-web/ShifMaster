const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require("@firebase/rules-unit-testing");
const { test, before, after, beforeEach } = require("node:test");
const fs = require("node:fs");

let testEnv;
const PROJECT_ID = process.env.GCP_PROJECT || "demo-no-project";
const ALEX_UID = "alex_supervisor_uid";
const BOB_UID = "bob_usuario_uid";
const CARLA_UID = "carla_usuario_uid";
const SPOOF_UID = "spoof_uid";
const WORKSPACE_ID = "main_store";

const [emulatorHost, emulatorPortStr] = (
  process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8085"
).split(":");
const emulatorPort = parseInt(emulatorPortStr, 10);

function alexDb() {
  return testEnv
    .authenticatedContext(ALEX_UID, {
      email: "Alex.Calle.Amayo@gmail.com",
      email_verified: true,
    })
    .firestore();
}

function bobDb() {
  return testEnv
    .authenticatedContext(BOB_UID, {
      email: "bob.tienda@gmail.com",
      email_verified: true,
    })
    .firestore();
}

function carlaDb() {
  return testEnv
    .authenticatedContext(CARLA_UID, {
      email: "carla.tienda@gmail.com",
      email_verified: true,
    })
    .firestore();
}

function spoofAlexDb() {
  return testEnv
    .authenticatedContext(SPOOF_UID, {
      email: "alex.calle.amayo@gmail.com",
      email_verified: false,
    })
    .firestore();
}

before(async () => {
  const rules = fs.readFileSync("./firestore.rules", "utf8");
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules,
      host: emulatorHost,
      port: emulatorPort,
    },
  });
});

after(async () => {
  if (testEnv) await testEnv.cleanup();
});

beforeEach(async () => {
  if (testEnv) await testEnv.clearFirestore();
});

test("Email spoofing & unauthenticated access are strictly rejected", async () => {
  const unauth = testEnv.unauthenticatedContext().firestore();
  const spoof = spoofAlexDb();
  const t1 = new Date(Date.now() - 5000);

  await assertFails(unauth.collection("workspaces").doc(WORKSPACE_ID).get());
  await assertFails(
    spoof.collection("workspaces").doc(WORKSPACE_ID).set({
      name: "DAILYPRO Tienda Principal",
      createdByUid: SPOOF_UID,
      createdAt: t1,
      updatedAt: t1,
    })
  );
  await assertFails(
    spoof
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .get()
  );
});

test("New user starts as pending usuario; cannot self-approve, self-promote, list users, or access sections", async () => {
  const alex = alexDb();
  const bob = bobDb();
  const t1 = new Date(Date.now() - 8000);
  const t2 = new Date(Date.now() - 4000);

  // Alex bootstraps workspace and supervisor profile
  await assertSucceeds(
    alex.collection("workspaces").doc(WORKSPACE_ID).set({
      name: "DAILYPRO Tienda Principal",
      createdByUid: ALEX_UID,
      createdAt: t1,
      updatedAt: t1,
    })
  );
  await assertSucceeds(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(ALEX_UID)
      .set({
        userId: ALEX_UID,
        email: "alex.calle.amayo@gmail.com",
        displayName: "Alex Calle",
        role: "supervisor",
        status: "approved",
        createdAt: t1,
        updatedAt: t1,
      })
  );

  // Bob CANNOT self-register as approved, auditor, or supervisor
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .set({
        userId: BOB_UID,
        email: "bob.tienda@gmail.com",
        displayName: "Bob",
        role: "supervisor",
        status: "approved",
        createdAt: t1,
        updatedAt: t1,
      })
  );
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .set({
        userId: BOB_UID,
        email: "bob.tienda@gmail.com",
        displayName: "Bob",
        role: "auditor",
        status: "pending",
        createdAt: t1,
        updatedAt: t1,
      })
  );
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .set({
        userId: BOB_UID,
        email: "bob.tienda@gmail.com",
        displayName: "Bob",
        role: "usuario",
        status: "approved",
        createdAt: t1,
        updatedAt: t1,
      })
  );

  // Bob validly registers as usuario + pending
  await assertSucceeds(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .set({
        userId: BOB_UID,
        email: "bob.tienda@gmail.com",
        displayName: "Bob",
        role: "usuario",
        status: "pending",
        createdAt: t1,
        updatedAt: t1,
      })
  );

  // Pending Bob CANNOT self-approve, self-promote, list members, or read/write sections
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .update({
        status: "approved",
        updatedAt: t2,
      })
  );
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .get()
  );
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("sections")
      .doc("employees")
      .get()
  );
});

test("Supervisor approves, grants supervisor role, blocks, and deletes profiles; blocked/deleted users immediately lose section access", async () => {
  const alex = alexDb();
  const bob = bobDb();
  const carla = carlaDb();
  const t1 = new Date(Date.now() - 10000);
  const t2 = new Date(Date.now() - 6000);
  const t3 = new Date(Date.now() - 3000);
  const t4 = new Date(Date.now() - 1000);

  await assertSucceeds(
    alex.collection("workspaces").doc(WORKSPACE_ID).set({
      name: "DAILYPRO Tienda Principal",
      createdByUid: ALEX_UID,
      createdAt: t1,
      updatedAt: t1,
    })
  );
  await assertSucceeds(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(ALEX_UID)
      .set({
        userId: ALEX_UID,
        email: "alex.calle.amayo@gmail.com",
        displayName: "Alex Calle",
        role: "supervisor",
        status: "approved",
        createdAt: t1,
        updatedAt: t1,
      })
  );
  await assertSucceeds(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("sections")
      .doc("employees")
      .set({
        sectionKey: "employees",
        payload: { items: [] },
        revision: 1,
        createdByUid: ALEX_UID,
        updatedByUid: ALEX_UID,
        updatedByName: "Alex Calle",
        createdAt: t1,
        updatedAt: t1,
      })
  );

  // Bob & Carla sign in as pending usuarios
  await assertSucceeds(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .set({
        userId: BOB_UID,
        email: "bob.tienda@gmail.com",
        displayName: "Bob",
        role: "usuario",
        status: "pending",
        createdAt: t1,
        updatedAt: t1,
      })
  );
  await assertSucceeds(
    carla
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(CARLA_UID)
      .set({
        userId: CARLA_UID,
        email: "carla.tienda@gmail.com",
        displayName: "Carla",
        role: "usuario",
        status: "pending",
        createdAt: t1,
        updatedAt: t1,
      })
  );

  // Alex (Supervisor) lists all members and approves Bob
  await assertSucceeds(
    alex.collection("workspaces").doc(WORKSPACE_ID).collection("members").get()
  );
  await assertSucceeds(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .update({
        status: "approved",
        updatedAt: t2,
      })
  );

  // Approved Bob (usuario) can read sections, CANNOT write sections, CANNOT list members or approve Carla
  await assertSucceeds(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("sections")
      .doc("employees")
      .get()
  );
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("sections")
      .doc("employees")
      .update({
        payload: { items: [{ id: "hack" }] },
        revision: 2,
        updatedByUid: BOB_UID,
        updatedByName: "Bob",
        updatedAt: t2,
      })
  );
  await assertFails(
    bob.collection("workspaces").doc(WORKSPACE_ID).collection("members").get()
  );
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(CARLA_UID)
      .update({ status: "approved", updatedAt: t3 })
  );

  // Alex assigns Auditor role to Bob -> Auditor can read sections, CANNOT write sections or manage members
  await assertSucceeds(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .update({ role: "auditor", updatedAt: t2 })
  );
  await assertSucceeds(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("sections")
      .doc("employees")
      .get()
  );
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("sections")
      .doc("employees")
      .update({
        payload: { items: [{ id: "auditor_write" }] },
        revision: 2,
        updatedByUid: BOB_UID,
        updatedByName: "Bob",
        updatedAt: t3,
      })
  );
  await assertFails(
    bob.collection("workspaces").doc(WORKSPACE_ID).collection("members").get()
  );

  // Alex promotes Bob to Supervisor
  await assertSucceeds(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(BOB_UID)
      .update({ role: "supervisor", updatedAt: t3 })
  );

  // Promoted Supervisor Bob can now list members, update sections, and approve Carla
  await assertSucceeds(
    bob.collection("workspaces").doc(WORKSPACE_ID).collection("members").get()
  );
  await assertSucceeds(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("sections")
      .doc("employees")
      .update({
        payload: { items: [{ id: "e1" }] },
        revision: 2,
        updatedByUid: BOB_UID,
        updatedByName: "Bob",
        updatedAt: t3,
      })
  );
  await assertSucceeds(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(CARLA_UID)
      .update({ status: "approved", updatedAt: t3 })
  );

  // Promoted Supervisor Bob CANNOT block, demote, or delete primary Supervisor Alex
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(ALEX_UID)
      .update({ status: "blocked", updatedAt: t4 })
  );
  await assertFails(
    bob
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(ALEX_UID)
      .delete()
  );

  // Alex blocks Carla -> Carla immediately loses section access
  await assertSucceeds(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(CARLA_UID)
      .update({ status: "blocked", updatedAt: t4 })
  );
  await assertFails(
    carla
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("sections")
      .doc("employees")
      .get()
  );

  // Alex deletes Carla's profile
  await assertSucceeds(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(CARLA_UID)
      .delete()
  );
});

test("Shadow updates, ghost fields, and future timestamps remain blocked", async () => {
  const alex = alexDb();
  const t1 = new Date(Date.now() - 5000);
  const future = new Date(Date.now() + 60000);

  await assertSucceeds(
    alex.collection("workspaces").doc(WORKSPACE_ID).set({
      name: "DAILYPRO Tienda Principal",
      createdByUid: ALEX_UID,
      createdAt: t1,
      updatedAt: t1,
    })
  );
  await assertFails(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(ALEX_UID)
      .set({
        userId: ALEX_UID,
        email: "alex.calle.amayo@gmail.com",
        displayName: "Alex Calle",
        role: "supervisor",
        status: "approved",
        ghostAdmin: true,
        createdAt: t1,
        updatedAt: t1,
      })
  );
  await assertFails(
    alex
      .collection("workspaces")
      .doc(WORKSPACE_ID)
      .collection("members")
      .doc(ALEX_UID)
      .set({
        userId: ALEX_UID,
        email: "alex.calle.amayo@gmail.com",
        displayName: "Alex Calle",
        role: "supervisor",
        status: "approved",
        createdAt: future,
        updatedAt: future,
      })
  );
});
