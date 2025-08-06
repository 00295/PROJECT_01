"""update user table

Revision ID: 941dfc12e1d7
Revises: e5ca4e0f70b8
Create Date: 2025-08-01 15:23:53.064232

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "941dfc12e1d7"
down_revision: Union[str, Sequence[str], None] = "e5ca4e0f70b8"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column(
        "users", sa.Column("verification", sa.Boolean(), nullable=False)
    )
    op.add_column("users", sa.Column("token", sa.String(), nullable=True))


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column("users", "token")
    op.drop_column("users", "verification")
