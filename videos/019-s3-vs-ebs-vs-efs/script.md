---
topic: S3 vs EBS vs EFS
target_seconds: 80
---

## 1 hook-title
**Screen:** S3 vs EBS vs EFS | Who needs the data?
**Say:** Should you use S three, E B S, or E F S? It depends on who needs the data.

## 2 diagram
**Screen:** EBS: one server's disk | Two Availability Zones side by side, Zone A and Zone B. On "one server", an EC2 instance labeled Server 1 appears in Zone A. On "Its disk", an EBS volume appears below it in the same zone, joined to it by a line, with a small label reading Block storage. On "operating system", a note by the volume reads Operating system, and on "database" a second reads Database. On "second server", Server 2 appears in Zone B. On "can't attach", a line starts from Server 2 toward the volume and fails at the zone boundary, with a note reading Can't attach. On "one instance there", a note by the volume reads Normally one zone, one instance. Server 1 stays attached throughout.
**Say:** Say an online shop runs on one server, an E C two instance. Its disk is an E B S volume, holding the operating system and the shop's database. Now the shop gets busy, and you start a second server in another Availability Zone. It can't attach that volume. Normally, a volume lives in one zone, and attaches to one instance there.

## 3 diagram
**Screen:** EFS: folders many servers share | The same two servers in the same places. On "page templates", a note reading Page templates appears. On "shared file system", one EFS file system appears below and between the servers, outside both zones, holding the templates, with a small label reading File storage. On "mount it at once", a line joins each server to it, and a note reads Many Linux instances. On "edits a template", an edited template travels from Server 1 into EFS. On "sees the change", the edited template shows at Server 2, arriving from EFS and never directly from Server 1.
**Say:** Both servers do need the same page templates, though. So keep those in E F S, a shared file system. Many Linux instances can mount it at once, even from different zones. Say someone edits a template through the first server. The second server has the same shared folders, so it sees the change too.

## 4 diagram
**Screen:** S3: files by name, over the web | The same two servers in the same places, an S3 bucket below them, and a customer's Browser to one side. On "stores each photo", a photo travels from Server 1 into the bucket, which has a small label reading Object storage. On "called a key", the photo in the bucket is labeled Key: shoes.jpg. On "temporary link", a link travels from Server 1 to the browser. On "fetches the photo", the photo travels directly from the bucket to the browser, along a line that touches neither server. On "Neither server", both servers stay idle.
**Say:** Product photos are different, because customers need them too. The app stores each photo in an S three bucket, under a name called a key, like shoes dot J P G. When a customer opens the page, the app gives their browser a temporary link. The browser fetches the photo by name, over the web, straight from S three. Neither server has to pass it along.

## 5 side-by-side
**Screen:** EBS; Choose a size first; Most volumes charge for all of it | EFS and S3; No size to choose; Storage charged on what you keep
**Say:** You also pay for space differently. With E B S, you choose a size first, and most volumes charge for all of it, even the empty part. With E F S and S three, there's no size to choose. Storage is charged on what you keep there.

## 6 recap
**Screen:** Which one? | One server needs a disk → EBS | Many servers share the same folders → EFS | Your app stores and fetches files by name, over the web → S3
**Say:** [pause 0.4] So, which one should you use? If one server needs a disk, use E B S. If many servers share the same folders, use E F S. And if your app stores and fetches files by name, over the web, use S three. [pause 0.35] Follow for more A W S.
