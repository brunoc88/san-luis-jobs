import { loadUsers } from "./fake.user"
import { loadJobs } from "./fakeJobs"
import { loadLocations } from "./dummy.locations"
import clearTestDb from "./clearTestDb"
import { loadComplaints } from "./fake.complaints"
import { loadFeedbacks } from "./fake.feedbacks"

const loadDb = async () => {
    await clearTestDb()
    await loadJobs()
    await loadComplaints()
    await loadFeedbacks()
}

const main = async () => {
    await loadDb()
}

main()
    .catch(console.error)