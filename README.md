# Blog Application Backend

This project implements the required features for the assessment, please refer to the [document](https://docs.google.com/document/d/147zgWv3uuGxmFhDRm5dkpriFxvjPo1gEEekOZihpjVw/edit?tab=t.0#heading=h.akvmfnuoi19d). 

---

## Installation  

### 1. Clone the Repository  
```bash
git clone https://github.com/fakharrana/tammira-backend-assessment.git
```

### 2. Install Dependencies 
```bash
npm install
```

### 3. Set up Environment Variables (.env)
```bash
PORT=3000
MONGO_URL=mongodb://localhost:27017/sample_blogs
NODE_ENV=development
```

### 4. Database Setup (Seeding)
```bash
npm run seed:db
```
---

## Usage 

### 1. Development Mode
```bash
npm run dev
```

### 2. Production Mode
```bash
npm run start
```
---

## Running Tests

### 1. Run All Tests 
```bash
npm run test
```