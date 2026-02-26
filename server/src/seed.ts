import { db } from './db/connection';
import { hero, aboutMe, blog, techStack, work, contact } from './db/schema';

async function seed() {
    try {
        console.log('🌱 Seeding database...');

        // Clear existing data
        await db.delete(work);
        await db.delete(techStack);
        await db.delete(blog);
        await db.delete(aboutMe);
        await db.delete(hero);
        await db.delete(contact);

        console.log('✅ Cleared existing data');

        // Seed Hero
        await db.insert(hero).values({
            firstName: 'Nathapong',
            lastName: 'Sopapol',
            displayName: 'nSys',
            nickname: 'nicenathapong',
            birthDate: '2006-01-09',
            startDate: '2021-01-01',
            location: 'Lat Krabang, Bangkok',
            profileImage: 'https://cdn.aona.co.th/u/nicenathapong/files/971cb3d645718a12b473b1f759482eb697b430c62d27de7c986529fbbedeb870.jpg',
            emoji: '😁✨',
            webringUrl: 'https://webring.wonderful.software#nsys.site',
            positions: [
                {
                    logo: 'https://cdn.aona.co.th/u/nicenathapong/files/36cf26ff8990fad5ba1f9bae2994df6cd11786189036596ae206309cd30117f1.jpg',
                    title: 'board member',
                    organization: 'AONA Co., Ltd',
                    organizationUrl: 'https://aona.co.th',
                    since: 'Since Jan 2024'
                },
                {
                    logo: 'https://cdn.aona.co.th/u/nicenathapong/files/47745851e97a61478d2184d61b54cc34000ef37100c111bc4d4e9083aea63cb5.jpg',
                    title: 'the founder of',
                    organization: 'EasyDonate',
                    organizationUrl: 'https://easydonate.app',
                    since: 'Since Dec 2022'
                },
                {
                    logo: 'https://cdn.aona.co.th/u/nicenathapong/files/1d9c8e6d2c6222262a64dabec34ae62f589fd471bad4152b4cdc898b3ace474b.jpg',
                    title: 'Student (2nd year) in',
                    organization: 'Information Technology at KMITL',
                    organizationUrl: 'https://www.it.kmitl.ac.th/',
                    since: 'Since July 2024'
                }
            ]
        });

        console.log('✅ Seeded Hero');

        // Seed AboutMe
        await db.insert(aboutMe).values({
            nickname: 'Nice',
            status: 'Taken',
            statusLink: 'https://www.instagram.com/fafromsys/',
            fullName: 'Nathapong Sopapol',
            birthday: 'Monday, January 9, 2006',
            location: 'Ladkrabang, Bangkok',
            facts: [
                {
                    title: 'Technology, Skyscrapers',
                    subtitle: 'Passions',
                    image: 'https://cdn.aona.co.th/u/nicenathapong/files/54404280a77583fada9d4662519a63f40246d658ee91d41c5054c444e8c08143.jpg',
                    type: 'image' as const
                },
                {
                    title: 'Samyang Hot Chicken Ramen',
                    subtitle: 'Favorite Food',
                    image: 'https://cdn.aona.co.th/u/nicenathapong/files/94155e7eb4512179d6d8642317acba33c83092919fd72e185337be2c65f78b8b.jpg',
                    type: 'image' as const
                },
                {
                    title: 'IT KMITL',
                    subtitle: 'Studying at',
                    image: 'https://cdn.aona.co.th/u/nicenathapong/files/f5531ebdc3fb2a5bab451b8befbe9dbba612de69090cc9404950af29fb009b6b.jpg',
                    type: 'image' as const
                }
            ]
        });

        console.log('✅ Seeded AboutMe');

        // Seed Blogs
        await db.insert(blog).values([
            {
                title: "YWC20: ค่ายที่ทำให้ 'Web Never Die' และชีวิตก็ไม่ตายเช่นกัน",
                slug: 'ywc20-never-die',
                image: 'https://cdn.aona.co.th/u/nicenathapong/files/0fadcafe916b2e5296b3fc07fe0ff8d0e7a7605e03777cfe0de98d2d52188f22.jpg',
                date: '5 Jun 2025',
                published: true
            },
            {
                title: 'Year Review 2024: ปีที่เริ่มต้นได้ดี แต่ก็เจอเรื่องชงสมชื่อ',
                slug: 'review2024-business-and-loss',
                image: 'https://cdn.aona.co.th/u/nicenathapong/files/462962b2e1bde47b225efa2c2fbb6f7be36f9c202b559a8692d13d1d56026148.jpg',
                date: '31 Dec 2024',
                published: true
            },
            {
                title: 'เมื่อ AI และ IDE อย่าง Cursor ช่วยปลุกไฟการทำงานที่มอดลง',
                slug: 'ai-and-cursor-ignite-work-passion',
                image: 'https://cdn.aona.co.th/u/nicenathapong/files/55682deb0d287e98e1a29f7474b983df1b6755fcc95fc657221d94e2eca144c1.jpg',
                date: '17 Dec 2024',
                published: true
            }
        ]);

        console.log('✅ Seeded Blogs');

        // Seed TechStack
        await db.insert(techStack).values([
            {
                category: 'Frontend Frameworks',
                order: 1,
                technologies: [
                    { name: 'React', icon: 'devicon-react-original colored' },
                    { name: 'Next.js', icon: 'devicon-nextjs-plain colored' },
                    { name: 'Astro', icon: 'devicon-astro-plain colored' },
                    { name: 'SvelteKit', icon: 'devicon-svelte-plain colored' },
                    { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' }
                ]
            },
            {
                category: 'Backend Frameworks',
                order: 2,
                technologies: [
                    { name: 'Express', icon: 'devicon-express-original' },
                    { name: 'NestJS', icon: 'devicon-nestjs-original colored' },
                    { name: 'Hono', icon: 'https://hono.dev/favicon.ico' },
                    { name: 'Elysia', icon: 'https://elysiajs.com/assets/elysia.svg' },
                    { name: 'Cloudflare Workers', icon: 'devicon-cloudflare-plain colored' }
                ]
            },
            {
                category: 'Languages & Runtimes',
                order: 3,
                technologies: [
                    { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
                    { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
                    { name: 'Node.js', icon: 'devicon-nodejs-plain-wordmark colored' },
                    { name: 'Bun', icon: 'devicon-bun-plain colored' },
                    { name: 'Python', icon: 'devicon-python-plain colored' },
                    { name: 'Java', icon: 'devicon-java-plain colored' },
                    { name: 'C#', icon: 'devicon-csharp-plain colored' },
                    { name: 'C', icon: 'devicon-c-plain colored' }
                ]
            },
            {
                category: 'Database & ORM',
                order: 4,
                technologies: [
                    { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
                    { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
                    { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
                    { name: 'Redis', icon: 'devicon-redis-plain colored' },
                    { name: 'Prisma', icon: 'devicon-prisma-original' },
                    { name: 'Drizzle ORM', icon: 'https://orm.drizzle.team/favicon.ico' }
                ]
            },
            {
                category: 'Real-time Communication',
                order: 5,
                technologies: [
                    { name: 'WebSocket', icon: 'devicon-socketio-original colored' },
                    { name: 'Socket.IO', icon: 'devicon-socketio-original colored' },
                    { name: 'EventStream', icon: 'devicon-javascript-plain colored' }
                ]
            },
            {
                category: 'DevOps & Infrastructure',
                order: 6,
                technologies: [
                    { name: 'Docker', icon: 'devicon-docker-plain colored' },
                    { name: 'PM2', icon: 'devicon-pm2-plain colored' },
                    { name: 'Nginx', icon: 'devicon-nginx-original colored' },
                    { name: 'Vercel', icon: 'devicon-vercel-plain colored' },
                    { name: 'Cloudflare', icon: 'devicon-cloudflare-plain colored' },
                    { name: 'GitHub Actions', icon: 'devicon-githubactions-plain colored' },
                    { name: 'Ubuntu', icon: 'devicon-ubuntu-plain colored' },
                    { name: 'Windows Server', icon: 'devicon-windows11-plain colored' }
                ]
            },
            {
                category: 'Design & Tools',
                order: 7,
                technologies: [
                    { name: 'Figma', icon: 'devicon-figma-plain colored' },
                    { name: 'Photoshop', icon: 'devicon-photoshop-plain colored' },
                    { name: 'Premiere Pro', icon: 'devicon-premierepro-plain colored' },
                    { name: 'Vegas Pro', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Vegas_Pro_21_logo.svg/2048px-Vegas_Pro_21_logo.svg.png' }
                ]
            }
        ]);

        console.log('✅ Seeded TechStack');

        // Seed Works
        await db.insert(work).values([
            {
                title: 'EasyDonate',
                description: 'A fee-free platform for streamers to receive donations.',
                image: 'https://cdn.aona.co.th/u/nicenathapong/files/e7c3284425a01267fc4d46fabafca062963f1aa53df5aa568972b7456915bd44.png',
                year: '2023',
                size: 'large',
                watermark: 'ezdn.app',
                tags: [
                    { label: '2023', url: '' },
                    { label: 'AONA', url: 'https://aona.co.th' }
                ],
                links: [
                    { url: 'https://easydonate.app', type: 'website' as const }
                ],
                order: 1
            },
            {
                title: 'OPHTUS Store',
                description: 'Online store of OPHTUS, a famous Thai eyeglass brand.',
                image: 'https://cdn.aona.co.th/1hplvg7q4/ophtus_store.png',
                year: '2023',
                size: 'large',
                watermark: 'ophtus.com',
                tags: [
                    { label: '2023', url: '' },
                    { label: 'OPHTUS', url: 'https://ophtus.com' }
                ],
                links: [
                    { url: 'https://ophtus.com', type: 'website' as const }
                ],
                order: 2
            },
            {
                title: 'ITCAMP21',
                description: 'Website for ITCAMP21',
                image: 'https://cdn.aona.co.th/u/nicenathapong/files/6533019809934aee94a1177b7bcf05eeeffcea97ebf9bb0b756651b21255fd0f.png',
                year: '2025',
                size: 'small',
                tags: [
                    { label: '2025', url: '' },
                    { label: 'ITKMITL', url: 'https://www.it.kmitl.ac.th/' }
                ],
                links: [
                    { url: 'https://itcamp.it.kmitl.ac.th', type: 'website' as const }
                ],
                order: 3
            },
            {
                title: "TobeIT'68",
                description: "Website for TobeIT'68",
                image: 'https://cdn.aona.co.th/u/nicenathapong/files/ff810dd1683ad323bb7ce2c2725a87cd879b2d6bded7255cf62a599f330bf35c.png',
                year: '2024',
                size: 'small',
                tags: [
                    { label: '2024', url: '' },
                    { label: 'ITKMITL', url: 'https://www.it.kmitl.ac.th/' }
                ],
                links: [
                    { url: 'https://tobeit.it.kmitl.ac.th', type: 'website' as const }
                ],
                order: 4
            },
            {
                title: 'Arcade TopUp',
                description: 'Gaming topup platform',
                image: 'https://cdn.aona.co.th/1hpm7cqva/arcade-topup-website.png',
                year: '2023',
                size: 'small',
                tags: [
                    { label: '2023', url: '' },
                    { label: 'Altsera', url: 'https://altsera.com/' }
                ],
                links: [
                    { url: 'https://arcade.topup.in.th', type: 'website' as const }
                ],
                order: 5
            }
        ]);

        console.log('✅ Seeded Works');

        // Seed Contact
        await db.insert(contact).values({
            email: 'nice@nicenathapong.com',
            socials: [
                { platform: 'GitHub', username: 'nicenathapong', url: 'https://github.com/nicenathapong', icon: 'devicon-github-original' },
                { platform: 'Instagram', username: 'nicenathapong', url: 'https://instagram.com/nicenathapong', icon: 'devicon-instagram-plain colored' },
                { platform: 'Facebook', username: 'Nathapong Sopapol', url: 'https://facebook.com/nicenathapong', icon: 'devicon-facebook-plain colored' }
            ]
        });

        console.log('✅ Seeded Contact');

        console.log('🎉 Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seed error:', error);
        process.exit(1);
    }
}

seed();
