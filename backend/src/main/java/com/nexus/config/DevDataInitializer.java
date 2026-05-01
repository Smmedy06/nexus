package com.nexus.config;

import com.nexus.entity.Contact;
import com.nexus.entity.ContactEmail;
import com.nexus.entity.ContactPhone;
import com.nexus.entity.User;
import com.nexus.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

/**
 * Seeds a demo account and sample contacts when the database is empty (dev profile).
 * Login: demo@nexus.app / Demo@123
 */
@Component
@Profile("dev")
public class DevDataInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DevDataInitializer.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DevDataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (userRepository.count() > 0) {
            return;
        }

        User demo = new User();
        demo.setFirstName("Demo");
        demo.setLastName("User");
        demo.setEmail("demo@nexus.app");
        demo.setPasswordHash(passwordEncoder.encode("Demo@123"));
        demo.setRole("ROLE_USER");
        demo.setActive(true);

        // Rich sample contacts (emails + phones + mix of favorites)
        addContact(demo, "Sarah", "Chen", "Ms", "Northwind Labs", "Principal Engineer",
                LocalDate.of(1988, 3, 12), true,
                new String[]{"WORK", "sarah.chen@northwindlabs.io"},
                new String[]{"MOBILE", "+1 415-555-0198"},
                "Prefers email async updates.");

        addContact(demo, "Marcus", "Okonkwo", "Mr", "Helios Retail", "Ops Director",
                LocalDate.of(1979, 11, 2), false,
                new String[]{"WORK", "marcus.okonkwo@heliosretail.com", "PERSONAL", "marcus.o@gmail.com"},
                new String[]{"WORK", "+44 20 7946 0955"},
                null);

        addContact(demo, "Elena", "Vasquez", "Dr", "Silverline Health", "Chief Medical Officer",
                LocalDate.of(1975, 7, 21), true,
                new String[]{"WORK", "elena.vasquez@silverline.health"},
                new String[]{"MOBILE", "+34 612 555 441"},
                "Conference speaker — Tuesday afternoons blocked.");

        addContact(demo, "James", "Whitmore", null, "Atlas Forge", "Staff Engineer",
                null, false,
                new String[]{"WORK", "j.whitmore@atlasforge.dev"},
                new String[]{"HOME", "+1 503-555-0144"},
                null);

        addContact(demo, "Priya", "Sharma", "Mrs", "Vertex Systems", "Tech Lead",
                LocalDate.of(1990, 5, 30), false,
                new String[]{"WORK", "priya.sharma@vertex.io"},
                new String[]{"MOBILE", "+91 98765 43210", "WORK", "+91 80 5555 2100"},
                null);

        addContact(demo, "Olivier", "Dubois", "Mr", "Maison Cartier Studio", "Creative Director",
                LocalDate.of(1984, 1, 9), false,
                new String[]{"WORK", "olivier.dubois@maisoncartier.studio"},
                new String[]{"MOBILE", "+33 6 12 34 56 78"},
                null);

        addContact(demo, "Hannah", "Park", null, "Signal Metrics", "Product Designer",
                LocalDate.of(1995, 9, 3), true,
                new String[]{"WORK", "hannah@signalmetrics.co", "PERSONAL", "hpark.design@gmail.com"},
                new String[]{"MOBILE", "+1 646-555-0182"},
                null);

        addContact(demo, "Ahmed", "Al-Rashid", "Mr", "Red Sands Logistics", "Fleet Manager",
                null, false,
                new String[]{"WORK", "a.alrashid@redsands-logistics.ae"},
                new String[]{"WORK", "+971 4 555 7788"},
                null);

        addContact(demo, "Isabelle", "Moreau", "Prof", "Université Lumière", "Research Lead",
                LocalDate.of(1981, 4, 17), false,
                new String[]{"WORK", "isabelle.moreau@lumierre.edu"},
                new String[]{"OTHER", "+33 4 72 10 20 30"},
                null);

        addContact(demo, "David", "Nguyen", null, "Copperline Finance", "Risk Analyst",
                LocalDate.of(1992, 12, 5), false,
                new String[]{"WORK", "david.nguyen@copperline.fin"},
                new String[]{"MOBILE", "+61 412 555 903"},
                null);

        addContact(demo, "Fatima", "Rahman", "Mrs", "Crescent Media", "Executive Producer",
                LocalDate.of(1987, 8, 26), true,
                new String[]{"WORK", "fatima.rahman@crescent.media"},
                new String[]{"WORK", "+92 300 5556677"},
                null);

        addContact(demo, "Lucas", "Bergström", "Mr", "Nordic Grid", "Solutions Architect",
                null, false,
                new String[]{"WORK", "lucas.bergstrom@nordicgrid.se"},
                new String[]{"MOBILE", "+46 70 555 44 33"},
                null);

        addContact(demo, "Yuki", "Tanaka", null, "Tokyo Circuit Labs", "Firmware Engineer",
                LocalDate.of(1993, 2, 28), false,
                new String[]{"WORK", "y.tanaka@tokyocircuit.jp"},
                new String[]{"WORK", "+81 3 5555 8811"},
                null);

        userRepository.save(demo);
        log.info("Dev seed: created demo user demo@nexus.app with {} contacts", demo.getContacts().size());
    }

    private void addContact(User owner, String first, String last, String title, String company, String jobTitle,
                           LocalDate birthday, boolean favorite,
                           String[] emailsAlternatingLabelValue,
                           String[] phonesAlternatingLabelValue,
                           String notes) {
        Contact c = new Contact();
        c.setUser(owner);
        c.setFirstName(first);
        c.setLastName(last);
        c.setTitle(title);
        c.setCompany(company);
        c.setJobTitle(jobTitle);
        c.setBirthday(birthday);
        c.setFavorite(favorite);
        c.setNotes(notes);

        if (emailsAlternatingLabelValue != null) {
            for (int i = 0; i + 1 < emailsAlternatingLabelValue.length; i += 2) {
                ContactEmail e = new ContactEmail();
                e.setContact(c);
                e.setLabel(emailsAlternatingLabelValue[i]);
                e.setValue(emailsAlternatingLabelValue[i + 1]);
                e.setPrimary(i == 0);
                c.getEmailAddresses().add(e);
            }
        }
        if (phonesAlternatingLabelValue != null) {
            for (int i = 0; i + 1 < phonesAlternatingLabelValue.length; i += 2) {
                ContactPhone p = new ContactPhone();
                p.setContact(c);
                p.setLabel(phonesAlternatingLabelValue[i]);
                p.setValue(phonesAlternatingLabelValue[i + 1]);
                p.setPrimary(i == 0);
                c.getPhoneNumbers().add(p);
            }
        }
        owner.getContacts().add(c);
    }
}
