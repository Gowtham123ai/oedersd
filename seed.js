require('dotenv').config();
const mongoose = require('./config/mongoose');
const Food = require('./models/food');

const foods = [
    {
        name: 'Mutton Biriyani',
        description: 'Delicious Mutton Biriyani',
        price: 320,
        imagePath: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSl2RfVMQ2qt_NbDQcqW_f9WNeiEn-vib1ea5fqMzfDuzqcZzZO0l2twNFcJHTX0D5MvA4owXrfhT95n_l4aOzI5R4DYpbt28uGkdUL_7kTKyr17uZBTVfZDhSBcZ4nWzUlGZdVIliNtVZd9O_xzqGzDf2MRhYTBXNi4narYkKiR7GMv=s1024-rj'
    },
    {
        name: 'Naatukozhi Biriyani',
        description: 'Delicious Naatukozhi Biriyani',
        price: 280,
        imagePath: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSl2RfVMQ2qt_NbDQcqW_f9WNeiEn-vib1ea5fqMzfDuzqcZzZO0l2twNFcJHTX0D5MvA4owXrfhT95n_l4aOzI5R4DYpbt28uGkdUL_7kTKyr17uZBTVfZDhSBcZ4nWzUlGZdVIliNtVZd9O_xzqGzDf2MRhYTBXNi4narYkKiR7GMv=s1024-rj'
    },
    {
        name: 'Chicken Biriyani',
        description: 'Delicious Chicken Biriyani',
        price: 220,
        imagePath: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSl2RfVMQ2qt_NbDQcqW_f9WNeiEn-vib1ea5fqMzfDuzqcZzZO0l2twNFcJHTX0D5MvA4owXrfhT95n_l4aOzI5R4DYpbt28uGkdUL_7kTKyr17uZBTVfZDhSBcZ4nWzUlGZdVIliNtVZd9O_xzqGzDf2MRhYTBXNi4narYkKiR7GMv=s1024-rj'
    },
    {
        name: 'Vaankozhi Biriyani',
        description: 'Delicious Vaankozhi Biriyani',
        price: 300,
        imagePath: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSl2RfVMQ2qt_NbDQcqW_f9WNeiEn-vib1ea5fqMzfDuzqcZzZO0l2twNFcJHTX0D5MvA4owXrfhT95n_l4aOzI5R4DYpbt28uGkdUL_7kTKyr17uZBTVfZDhSBcZ4nWzUlGZdVIliNtVZd9O_xzqGzDf2MRhYTBXNi4narYkKiR7GMv=s1024-rj'
    }
];

async function seedFoods() {
    try {
        for (let food of foods) {
            const existing = await Food.findOne({ name: food.name });
            if (!existing) {
                await Food.create(food);
                console.log(`Added ${food.name}`);
            } else {
                await Food.updateOne({ name: food.name }, { imagePath: food.imagePath });
                console.log(`Updated image for ${food.name}`);
            }
        }
        console.log('Seeding completed');
    } catch (err) {
        console.error('Error seeding foods:', err);
    } finally {
        mongoose.connection.close();
    }
}

seedFoods();
