# S3 vs EBS vs EFS

**Question:** S3 vs EBS vs EFS: which one should I use?
**Takeaway:** Ask who needs the data, and how. For one server's disk, use EBS. For folders that many servers share, use
EFS. For files your app stores and fetches over the web by name, use S3.
**Why it's searched:** All three are "AWS storage", and two of the names differ by one letter. Students learn "block, file,
object" and still can't say which one a situation needs. AWS has a storage decision guide and its own EBS vs EFS and EFS
vs S3 comparison pages, and there are many independent articles on exactly this three-way question.
**Points:**
- EBS is a disk, called a volume, that you attach to an EC2 instance, normally one. It suits the boot drive and a
  database. A volume normally lives in one Availability Zone, and the instance has to be in that zone.
- EFS is a shared file system. Many Linux instances, in different Availability Zones, mount it at once and see the same
  files.
- S3 is object storage. Your app puts a whole file in a bucket under a name, called a key, and asks for it by that key
  over the web. It suits photos, backups and logs.
- New information just before the recap: how you pay for space. With EBS you choose a size first, and most volumes charge
  for all of it, even the empty part. EFS and S3 have no size to choose, and storage is charged on what you keep there.
- Recap: the takeaway.

**Scene outline:**
- hook-title: S3 vs EBS vs EFS | Who needs the data? Ask the question in the first sentence.
- diagram: EBS. An online shop runs on one server, with an EBS volume attached holding its operating system and database.
  A second server starts in another Availability Zone, and it can't attach that volume.
- diagram: EFS. Both servers now mount one EFS file system holding the shop's page templates. Someone edits a template
  through one server, and the other server sees the change.
- diagram: S3. The app stores a product photo in a bucket under a key, such as `shoes.jpg`. A customer's browser then
  fetches the photo straight from S3, without going through either server.
- side-by-side: EBS: You pick a size; most volumes bill for all of it | EFS and S3: No size to pick; storage billed on
  what you keep. Don't say which service to choose here.
- recap: title "Which one?" | One server needs a disk → EBS | Many servers share the same folders → EFS | Your app stores
  and fetches files over the web → S3. Ask the question again, then answer in full sentences that run on.

If the script runs long, shorten the payment scene first, then the lists of examples. Never cut the second server, because
it's the reason EFS exists.

**For the script and visuals:**
- One shop throughout, with the same two servers in the same places. Each service holds something different: the server's
  own system and database, templates both servers need, and photos for customers. Don't put photos or uploads in EFS,
  because EFS and S3 then look like the same answer.
- Teach by access, not by "block, file, object". Those words can appear on screen as small labels.
- Keep "disk", "shared folders" and "by name" from the takeaway, and use the same words in the recap.
- The second server shows a limit of the ordinary volume, so keep "normally" or "this volume" in that line.

**Leave out:**
- Instance store, S3 storage classes and FSx, which are for other videos.
- Snapshots, volume types, IOPS, throughput modes, durability figures, size limits and prices.
- Ways to mount a bucket, in the narration. A small on-screen note in the S3 scene is fine: "S3 Files can also mount a
  bucket as a file system".

**Accuracy risks:**
Checked on 2027-01-02. Sourced facts come from search summaries of those pages, and no full page was opened. The
fact-checker should open each one and quote it. "Not confirmed" means from memory. EBS and S3 both changed in 2026, so older
articles and study notes are wrong on the first three.

The four to check first:
- "With EBS you pay for the size you provision": no longer true of every volume. Adaptive Volumes (gp3a and io2a),
  announced in November 2026, charge for the data stored. Other types, including gp3, still charge for the provisioned
  size until the volume is deleted. Say "most volumes", meaning most types. Source: https://aws.amazon.com/ebs/pricing/ and
  https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-adaptive-volumes/
- "An EBS volume lives in one Availability Zone": no longer true of every volume. Multi-AZ volumes, announced in November
  2026 for gp3 and io2, keep a standby copy in a second zone. An instance there can't read, write or mount the standby until
  you fail over, and failover isn't automatic. So they aren't shared storage and don't replace EFS. Say "normally". Source:
  https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html
- "S3 isn't a file system" or "you can't mount S3": don't say either.
  - S3 Files, launched in 2026 and built on EFS, mounts a general purpose bucket over NFS with full file reads and writes, and
    several machines can share it. Source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html
  - Mountpoint for Amazon S3 is an older Linux client with limits. It can't modify existing files in general purpose buckets.
    Source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mountpoint.html
  - So never say "only EFS" can share files between servers. EFS is the standard answer for plain shared folders; S3 Files
    fits when the data belongs in a bucket. That second half is our reading, not an AWS quote.
- "An EBS volume attaches to only one instance": wrong. Multi-Attach lets io1, io2 and io2a volumes attach to up to 16
  Nitro instances in the same zone. Ordinary file systems aren't safe to use that way, so it isn't a shared folder. Say
  "normally one". Source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html

Other claims:
- "The instance has to be in that zone": true for attaching an ordinary volume. A snapshot can create a new volume in
  another zone, so don't say the data can never move. Source:
  https://docs.aws.amazon.com/ebs/latest/userguide/ebs-restoring-volume.html
- EFS across zones: true of Regional file systems, the recommended type. One Zone file systems keep data in one zone and
  have a single mount target. Don't say "EFS is always in several zones". Source:
  https://docs.aws.amazon.com/efs/latest/ug/availability-durability.html
- EFS and Windows: not supported on Windows instances, so say "Linux instances" at least once. EC2 Mac instances can mount
  it, so don't say "only Linux". Source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AmazonEFS.html
- "See the same files": fine. Don't say a change appears "instantly", because client caching can delay it (not confirmed).
  Check https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html
- "Storage is charged on what you keep there": true for storage, but not the whole bill. S3 also charges for requests and
  data transfer, and EFS for data read and written. Some S3 storage classes have minimum durations, and minimum object
  sizes too (sizes not confirmed). Keep the word "storage", and don't say "you only pay for what you store" or that any
  service is cheapest. Source: https://aws.amazon.com/s3/pricing/ and https://aws.amazon.com/efs/pricing/
- "No size to choose": true. EFS grows and shrinks as you add and remove files. An EBS volume can be made bigger later but
  not smaller, so don't say its size is fixed. Source:
  https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html
- "Puts a whole file": fine for an ordinary upload. Don't add that objects can never be changed or appended to: S3 Express One
  Zone directory buckets support appends. Apps can also read part of an object (not confirmed).
- "A browser fetches it straight from S3": buckets are private by default, so the app has to allow it, such as with a
  temporary link (not confirmed). Don't suggest every object is public.
- S3 and zones: most storage classes keep data in at least three zones, but One Zone-IA and Express One Zone use one. The
  video doesn't need this claim. Source:
  https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html
- A database on EBS: fine for one you run on EC2 yourself. Don't imply it's the only way to run one.

Left for later videos: EBS vs instance store, S3 storage classes, EFS vs FSx, and S3 Files vs EFS.
