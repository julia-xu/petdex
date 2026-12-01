import unittest
from datetime import datetime, timezone

from models.pet import Pet


def sample_pet(**overrides):
    data = {
        "name": "Miso",
        "species": "cat",
        "description": "A small cat",
        "personality": "curious",
        "fun_fact": "Loves boxes",
        "rarity": "Common",
        "tags": ["fluffy"],
    }
    data.update(overrides)
    return Pet(**data)


class PetDefaultsTest(unittest.TestCase):
    def test_each_pet_gets_a_unique_id(self):
        first = sample_pet(name="Miso")
        second = sample_pet(name="Nori")

        self.assertNotEqual(first.id, second.id)
        self.assertEqual(len(first.id), 36)
        self.assertEqual(len(second.id), 36)

    def test_collected_at_is_set_when_the_pet_is_created(self):
        before = datetime.now(timezone.utc)
        pet = sample_pet()
        after = datetime.now(timezone.utc)

        collected = datetime.fromisoformat(pet.collected_at)
        self.assertGreaterEqual(collected, before)
        self.assertLessEqual(collected, after)
        self.assertIsNotNone(collected.tzinfo)

    def test_explicit_id_and_timestamp_are_kept(self):
        pet = sample_pet(
            id="custom-id",
            collected_at="2020-01-01T00:00:00+00:00",
        )

        self.assertEqual(pet.id, "custom-id")
        self.assertEqual(pet.collected_at, "2020-01-01T00:00:00+00:00")


if __name__ == "__main__":
    unittest.main()
